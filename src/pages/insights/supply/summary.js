import React, { useEffect, useMemo, useState } from 'react';
import Head from '@docusaurus/Head';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useColorMode } from '@docusaurus/theme-common';
import EChart from '@site/src/components/Layout/EChart';
import { gridColor, legendAbove } from '@site/src/components/TreasurySections/chartOptions';
import Link from "@docusaurus/Link";
import Heading from '@theme/Heading';
import Divider from "@site/src/components/Layout/Divider";
import {translate} from '@docusaurus/Translate';

import { makeApiClient } from '@site/src/utils/insights/api';
import { parseApiError } from '@site/src/utils/insights/errors';
import { convertLovelacesToAda, sumWithdrawalAmounts } from '@site/src/utils/insights/numbers';
import { MIN_EPOCH, GOVERNANCE_EPOCH_THRESHOLD, getEpochDate } from '@site/src/utils/insights/epochs';
import EpochRangeSlider, { useEpochRange } from '@site/src/components/Layout/EpochRangeSlider';

// Layout components 
import InsightsLayout from '@site/src/components/Layout/InsightsLayout';
import TitleWithText from '@site/src/components/Layout/TitleWithText';
import InsightsFooter from '@site/src/components/Layout/InsightsFooter';
import OpenGraphInfo from '@site/src/components/Layout/OpenGraphInfo';

// Cookie that remembers the selected epoch range on this page.
const COOKIE_NAME = 'supply_summary_epoch_range';

// ────────────────────────────────────────────────────────────────────────────
//  Page Meta
// ────────────────────────────────────────────────────────────────────────────
export const meta = {
  pageName: 'supply-summary',
  pageTitle: translate({id: 'insightsSupplySummary.meta.pageTitle', message: 'Cardano Supply Summary'}),
  pageDescription: translate({id: 'insightsSupplySummary.meta.pageDescription', message: 'Historical analysis of Cardano ada supply distribution across reserves, rewards, treasury, and deposits.'}),
  title: translate({id: 'insightsSupplySummary.meta.title', message: 'Cardano Supply Summary'}),
  date: '',
  og: {
    title: translate({id: 'insightsSupplySummary.og.title', message: 'Cardano Supply Summary'}),
    description: translate({id: 'insightsSupplySummary.og.description', message: 'Explore historical trends in Cardano supply distribution, reserves, rewards, treasury, and deposits.'})
  },
  tags: ['economics', 'staking', 'treasury'],
  indexed: true
};

// ────────────────────────────────────────────────────────────────────────────
//  Line Chart Component (ECharts)
// ────────────────────────────────────────────────────────────────────────────
function LineChartEcharts({ chartData, title, yAxisName = 'ada', hasSecondYAxis = false, yAxisMin, yAxisMax }) {
  const { colorMode } = useColorMode();
  const isDark = colorMode === 'dark';
  const option = useMemo(() => {
    if (!chartData || !chartData.series || !chartData.series.length) return null;

    // Determine if we need dual y-axis
    const needsDualAxis = hasSecondYAxis || chartData.series.some(s => s.yAxisIndex === 1);
    
    // Get colors from series for axis coloring
    const leftAxisColor = chartData.series.find(s => s.yAxisIndex === 0 || !s.yAxisIndex)?.color || (isDark ? '#fff' : '#000');
    const rightAxisColor = chartData.series.find(s => s.yAxisIndex === 1)?.color || (isDark ? '#fff' : '#000');
    
    const { legend, extraTop } = legendAbove({ names: chartData.series.map(s => s.name), color: isDark ? '#fff' : '#000', top: 10 });

    // Quiet grid lines, so the data line stays the strongest mark.
    const splitLine = { lineStyle: { color: gridColor(isDark) } };

    const yAxisConfig = needsDualAxis ? [
      {
        type: 'value',
        name: yAxisName,
        nameTextStyle: { color: leftAxisColor },
        position: 'left',
        splitLine,
        axisLine: { lineStyle: { color: leftAxisColor } },
        axisLabel: { 
          color: leftAxisColor,
          formatter: (value) => value.toLocaleString()
        }
      },
      {
        type: 'value',
        name: '%',
        nameTextStyle: { color: rightAxisColor },
        position: 'right',
        // The left axis draws the grid, a second set would not line up with it.
        splitLine: { show: false },
        min: 0,
        max: 100,
        axisLine: { lineStyle: { color: rightAxisColor } },
        axisLabel: { 
          color: rightAxisColor,
          formatter: (value) => `${value.toFixed(1)}%`
        }
      }
    ] : [{
      type: 'value',
      name: yAxisName,
      nameTextStyle: { color: leftAxisColor },
      splitLine,
      axisLine: { lineStyle: { color: leftAxisColor } },
      axisLabel: { 
        color: leftAxisColor,
        formatter: (value) => value.toLocaleString()
      },
      ...(yAxisMin !== undefined && { min: yAxisMin }),
      ...(yAxisMax !== undefined && { max: yAxisMax })
    }];

    return {
      tooltip: {
        trigger: 'axis',
        // Keep the box inside the chart so it is never cut off on narrow screens.
        confine: true,
        formatter: (params) => {
          const epoch = params[0].axisValue;
          const epochDate = getEpochDate(epoch);
          let result = `Epoch ${epoch} (${epochDate})<br/>`;
          params.forEach(param => {
            if (param.value == null) return; // Skip null values
            const value = param.seriesName.includes('%') 
              ? `${param.value.toFixed(2)}%` 
              : `${param.value.toLocaleString()} ${yAxisName}`;
            result += `${param.marker}${param.seriesName}: ${value}<br/>`;
          });
          return result;
        }
      },
      legend,
      grid: {
        top: 60 + extraTop,
        left: '3%',
        // Half a date label wide, so the last label is not cut off.
        right: needsDualAxis ? '8%' : 40,
        // Room for the axis name below the two-line epoch labels.
        bottom: 32,
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: chartData.epochs,
        name: 'Epoch',
        nameLocation: 'middle',
        nameGap: 40,
        nameTextStyle: { color: isDark ? '#fff' : '#000' },
        axisLabel: { 
          color: isDark ? '#fff' : '#000',
          formatter: (value) => {
            const date = getEpochDate(value);
            return `${value}\n${date}`;
          }
        }
      },
      yAxis: yAxisConfig,
      series: chartData.series.map(s => ({
        name: s.name,
        type: s.type || 'line',
        data: s.data,
        smooth: s.type === 'bar' ? false : true,
        itemStyle: { color: s.color },
        yAxisIndex: s.yAxisIndex || 0
      }))
    };
  }, [chartData, isDark, yAxisName, hasSecondYAxis, yAxisMin, yAxisMax]);

  // A click on a data point opens that epoch's supply page.
  const onEvents = {
    click: (params) => {
      if (params.componentType === 'series' && params.dataIndex !== undefined) {
        const epoch = chartData.epochs[params.dataIndex];
        if (epoch) {
          window.location.href = `/insights/supply?epoch=${epoch}`;
        }
      }
    },
  };

  return <EChart option={option} notMerge={false} lazyUpdate onEvents={onEvents} height={400} />;
}

// ────────────────────────────────────────────────────────────────────────────
//  Main page content
// ────────────────────────────────────────────────────────────────────────────
function PageContent() {
  const { siteConfig: { customFields } } = useDocusaurusContext();
  const API_URL = customFields.CARDANO_ORG_API_URL;
  // Create the API client once via a lazy initializer instead of writing a
  // ref during render.
  const [apiClient] = useState(() => (API_URL ? makeApiClient(API_URL) : null));
  
  const location = useLocation();
  
  // State
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [errorInfo, setErrorInfo] = useState(null);
  const [currentEpochNo, setCurrentEpochNo] = useState(null);
  // Selected epoch range, kept in a cookie per page.
  const [range, setRange] = useEpochRange({ cookieName: COOKIE_NAME, min: MIN_EPOCH + 1, max: currentEpochNo });
  const startEpoch = range?.start ?? MIN_EPOCH + 1;
  const endEpoch = range?.end;
  const [allEpochData, setAllEpochData] = useState({}); // All loaded epoch data (cache)
  const [allWithdrawalsData, setAllWithdrawalsData] = useState({}); // All withdrawals (cache)
  const [allWithdrawalsDetails, setAllWithdrawalsDetails] = useState([]); // Individual withdrawal records

  // Fetch current epoch on mount
  useEffect(() => {
    const fetchCurrentEpoch = async () => {
      if (!API_URL) return;
      try {
        const api = apiClient ?? makeApiClient(API_URL);
        const tipRes = await api.get('/tip');
        const tipEpoch = tipRes.data?.[0]?.epoch_no;
        setCurrentEpochNo(tipEpoch);
      } catch (err) {
        console.warn('Failed to fetch current epoch:', err);
        setErrorInfo(parseApiError(err));
      }
    };
    fetchCurrentEpoch();
  }, [API_URL, apiClient]);

  // Fetch ALL epoch data once on initial load
  const fetchAllEpochData = async () => {
    if (!API_URL || !currentEpochNo) return;
    
    setIsLoading(true);
    setIsInitialLoad(true);
    setErrorInfo(null);
    const api = apiClient ?? makeApiClient(API_URL);
    
    try {
      const minEpoch = MIN_EPOCH + 1;
      const maxEpoch = currentEpochNo;
      
      console.log(`Fetching all epoch data from ${minEpoch} to ${maxEpoch}...`);
      
      // Fetch all totals (no filter - returns all epochs)
      const allTotals = {};
      
      try {
        const totalsRes = await api.get('/totals?order=epoch_no.asc');
        totalsRes.data.forEach(item => {
          if (item.epoch_no) {
            allTotals[item.epoch_no] = item;
          }
        });
        console.log(`Fetched all totals (${totalsRes.data.length} epochs)`);
      } catch (err) {
        console.warn('Error fetching totals:', err);
      }
      
      setAllEpochData(allTotals);
      
      // Fetch all withdrawals
      const allWithdrawals = {};
      
      // Load legacy withdrawals from static pre-generated file
      try {
        const legacyWithdrawalsRes = await fetch('https://data.cardano.org/static/treasury-withdrawals-legacy.json');
        if (legacyWithdrawalsRes.ok) {
          const legacyData = await legacyWithdrawalsRes.json();
          legacyData.forEach(item => {
            if (item.epoch_no && item.totalAmount) {
              allWithdrawals[item.epoch_no] = parseInt(item.totalAmount, 10);
            }
          });
          console.log('Loaded legacy withdrawals from static file');
        } else {
          console.warn('Failed to load legacy withdrawals static file');
        }
      } catch (err) {
        console.warn('Error loading legacy withdrawals static file:', err);
      }
      
      // Governance withdrawals (epochs >= 571) - fetch all without epoch filter
      const withdrawalDetails = [];
      try {
        const withdrawalsRes = await api.get(
          `/proposal_list?proposal_type=eq.TreasuryWithdrawals&enacted_epoch=not.is.null&select=proposal_id,proposal_index,proposal_type,enacted_epoch,meta_json-%3Ebody-%3Etitle,withdrawal`
        );
        withdrawalsRes.data.forEach(item => {
          const epoch = item.enacted_epoch;
          if (epoch && epoch >= GOVERNANCE_EPOCH_THRESHOLD) {
            const totalAmount = sumWithdrawalAmounts(item.withdrawal);

            // Aggregate per epoch (existing behavior)
            if (!allWithdrawals[epoch]) allWithdrawals[epoch] = 0;
            allWithdrawals[epoch] += totalAmount;

            // Store individual withdrawal details (new)
            withdrawalDetails.push({
              epoch: epoch,
              amount: totalAmount,
              title: item.title || 'Untitled withdrawal',
              proposal_id: item.proposal_id,
              proposal_index: item.proposal_index
            });
          }
        });
        setAllWithdrawalsDetails(withdrawalDetails);
        console.log(`Fetched ${withdrawalDetails.length} governance withdrawals`);
      } catch (err) {
        console.warn('Error fetching governance withdrawals:', err);
      }
      
      // Initialize withdrawals to 0 for epochs without withdrawals
      for (let epoch = minEpoch; epoch <= maxEpoch; epoch++) {
        if (!(epoch in allWithdrawals)) {
          allWithdrawals[epoch] = 0;
        }
      }
      
      setAllWithdrawalsData(allWithdrawals);
      console.log('All epoch data loaded successfully');
      
    } catch (err) {
      setErrorInfo(parseApiError(err));
    } finally {
      setIsLoading(false);
      setIsInitialLoad(false);
    }
  };

  // Filter cached data when epoch range changes
  const filterEpochData = useMemo(() => {
    if (!startEpoch || !endEpoch || Object.keys(allEpochData).length === 0) {
      return [];
    }
    
    const filtered = [];
    for (let epoch = startEpoch; epoch <= endEpoch; epoch++) {
      if (allEpochData[epoch]) {
        filtered.push({
          epoch: epoch,
          totals: allEpochData[epoch]
        });
      }
    }
    
    return filtered.sort((a, b) => a.epoch - b.epoch);
  }, [startEpoch, endEpoch, allEpochData]);

  // Filtered data for the selected range; derived directly from the memo.
  const epochData = filterEpochData;

  // Fetch all data on initial load (only once)
  useEffect(() => {
    if (currentEpochNo && Object.keys(allEpochData).length === 0 && !isLoading && isInitialLoad) {
      // Trigger the one-time full data fetch once the current epoch is known.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchAllEpochData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentEpochNo]);

  // Get withdrawals for filtered epochs
  const withdrawalsData = useMemo(() => {
    const filtered = {};
    epochData.forEach(item => {
      filtered[item.epoch] = allWithdrawalsData[item.epoch] || 0;
    });
    return filtered;
  }, [epochData, allWithdrawalsData]);

  // Prepare chart data
  const reservesChartData = useMemo(() => {
    if (!epochData.length) return null;
    return {
      epochs: epochData.map(d => d.epoch),
      series: [{
        name: 'Reserves',
        data: epochData.map(d => convertLovelacesToAda(d.totals?.reserves || 0)),
        color: '#9a60b4'
      }]
    };
  }, [epochData]);

  const rewardsChartData = useMemo(() => {
    if (!epochData.length || epochData.length < 2) return null;
    // Calculate distributed rewards (delta reserves)
    // Start from index 1 since we need previous epoch to calculate delta
    const distributedRewards = [];
    const epochs = [];
    for (let i = 1; i < epochData.length; i++) {
      const prevReserves = epochData[i - 1].totals?.reserves || 0;
      const currReserves = epochData[i].totals?.reserves || 0;
      distributedRewards.push(convertLovelacesToAda(prevReserves - currReserves));
      epochs.push(epochData[i].epoch);
    }
    
    return {
      epochs: epochs,
      series: [{
        name: 'Distributed Rewards',
        data: distributedRewards,
        color: '#fac858'
      }]
    };
  }, [epochData]);

  const treasuryChartData = useMemo(() => {
    if (!epochData.length || epochData.length < 2) return null;
    
    // Calculate treasury amounts (all epochs)
    const treasuryAmounts = epochData.map(d => convertLovelacesToAda(d.totals?.treasury || 0));
    
    // Calculate treasury withdrawals (all epochs, in ada)
    const treasuryWithdrawals = epochData.map(d => {
      const withdrawals = withdrawalsData[d.epoch] || 0;
      return convertLovelacesToAda(withdrawals);
    });
    
    // Calculate treasury percentages (starting from epoch 1, since we need previous epoch)
    // First epoch gets null so it doesn't display
    const treasuryPercentages = [null];
    
    // Calculate treasury additions and percentages per epoch
    for (let i = 1; i < epochData.length; i++) {
      const epoch = epochData[i].epoch;
      const prevTreasury = epochData[i - 1].totals?.treasury || 0;
      const currTreasury = epochData[i].totals?.treasury || 0;
      
      // For legacy epochs (< 571), withdrawals reported for epoch X affect treasury in epoch X+1
      // For governance epochs (>= 571), withdrawals affect the same epoch
      // Use allWithdrawalsData to access previous epoch's withdrawal even if it's outside the selected range
      const withdrawals = epoch < GOVERNANCE_EPOCH_THRESHOLD
        ? (allWithdrawalsData[epoch - 1] || 0)  // Legacy: use withdrawal from previous epoch
        : (withdrawalsData[epoch] || 0);       // Governance: use withdrawal from current epoch
      
      // Calculate distributed rewards (delta reserves) in lovelace
      const prevReserves = epochData[i - 1].totals?.reserves || 0;
      const currReserves = epochData[i].totals?.reserves || 0;
      const distributedRewards = prevReserves - currReserves; // in lovelace
      
      // Treasury additions from rewards = net change + withdrawals
      // This gives us the gross amount that went INTO treasury from rewards
      const treasuryDelta = currTreasury - prevTreasury; // net change in lovelace
      const treasuryAdditionsFromRewards = treasuryDelta + withdrawals; // gross additions in lovelace
      
      // Calculate percentage: (treasury additions from rewards / distributed rewards) * 100
      // This shows what % of rewards went into treasury (excluding withdrawals)
      const percentage = distributedRewards > 0 && treasuryAdditionsFromRewards > 0 
        ? (treasuryAdditionsFromRewards / distributedRewards) * 100 
        : 0;
      treasuryPercentages.push(Math.max(0, Math.min(100, percentage))); // Clamp between 0-100
    }
    
    return {
      epochs: epochData.map(d => d.epoch),
      series: [
        {
          name: 'Treasury',
          data: treasuryAmounts,
          color: '#91cc75',
          yAxisIndex: 0,
          type: 'line'
        },
        {
          name: 'Treasury Withdrawals',
          data: treasuryWithdrawals,
          color: '#ee6666',
          yAxisIndex: 0,
          type: 'bar'
        },
        {
          name: 'Treasury % of Rewards',
          data: treasuryPercentages,
          color: '#73c0de',
          yAxisIndex: 1,
          type: 'line'
        }
      ]
    };
  }, [epochData, withdrawalsData, allWithdrawalsData]);

  const depositsChartData = useMemo(() => {
    if (!epochData.length) return null;
    const stakeDeposits = epochData.map(d => convertLovelacesToAda(d.totals?.deposits_stake || 0));
    const drepDeposits = epochData.map(d => convertLovelacesToAda(d.totals?.deposits_drep || 0));
    const proposalDeposits = epochData.map(d => convertLovelacesToAda(d.totals?.deposits_proposal || 0));
    
    return {
      epochs: epochData.map(d => d.epoch),
      series: [
        { name: 'Stake Deposits', data: stakeDeposits, color: '#ee6666' },
        { name: 'DRep Deposits', data: drepDeposits, color: '#73c0de' },
        { name: 'Proposal Deposits', data: proposalDeposits, color: '#3ba272' }
      ]
    };
  }, [epochData]);

  // Calculate summary statistics
  const reservesStats = useMemo(() => {
    if (!epochData.length) return null;
    const first = epochData[0].totals?.reserves || 0;
    const last = epochData[epochData.length - 1].totals?.reserves || 0;
    const delta = last - first;
    const percentChange = first > 0 ? ((delta / first) * 100).toFixed(2) : '0.00';
    return { first, last, delta, percentChange };
  }, [epochData]);

  const treasuryStats = useMemo(() => {
    if (!epochData.length) return null;
    const first = epochData[0].totals?.treasury || 0;
    const last = epochData[epochData.length - 1].totals?.treasury || 0;
    const delta = last - first;
    const percentChange = first > 0 ? ((delta / first) * 100).toFixed(2) : '0.00';
    
    // Calculate total withdrawals and additions
    let totalWithdrawals = 0;
    let totalAdditions = 0;
    for (let i = 1; i < epochData.length; i++) {
      const epoch = epochData[i].epoch;
      
      // For legacy epochs (< 571), withdrawals reported for epoch X affect treasury in epoch X+1
      // For governance epochs (>= 571), withdrawals affect the same epoch
      // Use allWithdrawalsData to access previous epoch's withdrawal even if it's outside the selected range
      const withdrawals = epoch < GOVERNANCE_EPOCH_THRESHOLD
        ? (allWithdrawalsData[epoch - 1] || 0)  // Legacy: use withdrawal from previous epoch
        : (allWithdrawalsData[epoch] || 0);       // Governance: use withdrawal from current epoch
      
      // Sum withdrawals that occurred in the selected range
      // (The offset only affects ratio calculations, not the total sum)
      totalWithdrawals += allWithdrawalsData[epoch] || 0;
      
      const prevTreasury = epochData[i - 1].totals?.treasury || 0;
      const currTreasury = epochData[i].totals?.treasury || 0;
      const treasuryDelta = currTreasury - prevTreasury;
      if (treasuryDelta > 0) {
        totalAdditions += treasuryDelta + withdrawals;
      }
    }
    
    return { first, last, delta, percentChange, totalWithdrawals, totalAdditions };
  }, [epochData, allWithdrawalsData]);

  const depositsStats = useMemo(() => {
    if (!epochData.length) return null;
    const last = epochData[epochData.length - 1].totals || {};
    // Ensure values are numbers before adding
    const stake = Number(last.deposits_stake || 0);
    const drep = Number(last.deposits_drep || 0);
    const proposal = Number(last.deposits_proposal || 0);
    return {
      stake: stake,
      drep: drep,
      proposal: proposal,
      total: stake + drep + proposal
    };
  }, [epochData]);

  // Filter individual withdrawals for selected epoch range
  const filteredWithdrawals = useMemo(() => {
    if (!startEpoch || !endEpoch) return [];
    return allWithdrawalsDetails
      .filter(w => w.epoch >= startEpoch && w.epoch <= endEpoch)
      .sort((a, b) => b.epoch - a.epoch || b.amount - a.amount); // Sort by epoch desc, then amount desc
  }, [allWithdrawalsDetails, startEpoch, endEpoch]);

  if (errorInfo && !epochData.length) {
    return (
      <>
        <Head>
          <meta name="robots" content="noindex" />
        </Head>
        <div role="alert" style={{ border: '1px solid var(--ifm-color-emphasis-300)', padding: 'var(--site-space-sm)', borderRadius: 8 }}>
          <h3 className="heading-look-h6" style={{ marginTop: 0 }}>{errorInfo.title}</h3>
          <p>{errorInfo.message}</p>
          <button type="button" className="button button--primary button--sm" onClick={() => window.location.reload()}>
            {translate({id: 'insightsSupply.error.retry', message: 'Retry'})}
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{meta.pageTitle}</title>
        <meta name="description" content={meta.pageDescription} />
      </Head>

      <TitleWithText headingLevel={2}
        description={[
          translate({id: 'insightsSupplySummary.intro.description', message: '**Explore historical trends in Cardano ada supply distribution** across reserves, rewards, treasury, and deposits. Select an epoch range to analyze how these key metrics evolved over time.'})
        ]}
        headingDot
      />

      {/* Epoch Selection */}
      <EpochRangeSlider
        title={translate({ id: 'insightsSupplySummary.epochSelect.title', message: 'Select Epoch Range' })}
        min={MIN_EPOCH + 1}
        max={currentEpochNo}
        start={range?.start}
        end={range?.end}
        onChange={setRange}
        startLabel={translate({ id: 'insightsSupplySummary.epochSelect.start', message: 'Start:' })}
        endLabel={translate({ id: 'insightsSupplySummary.epochSelect.end', message: 'End:' })}
        epochLabel="Epoch"
      >
        {currentEpochNo && (
          <>
            {isLoading && (
              <p style={{ margin: 0, color: 'var(--ifm-color-emphasis-600)' }}>
                {isInitialLoad ? translate({id: 'insightsSupplySummary.loading.initial', message: 'Loading all epoch data (this may take a moment)...'}) : translate({id: 'insightsSupplySummary.loading.data', message: 'Loading data...'})}
              </p>
            )}
            {!isLoading && Object.keys(allEpochData).length > 0 && (
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ifm-color-emphasis-600)', marginTop: 'var(--site-space-2xs)' }}>
                {translate({id: 'insightsSupplySummary.loading.loaded', message: 'Loaded {count} epochs. Adjust the slider to filter the range.'}, {count: Object.keys(allEpochData).length})}
              </p>
            )}
          </>
        )}
        {!currentEpochNo && <p>{translate({ id: 'insightsSupplySummary.loading.currentEpoch', message: 'Loading current epoch...' })}</p>}
      </EpochRangeSlider>

      {/* Table of Contents */}
      {epochData.length > 0 && (
        <div style={{ margin: 'var(--site-space-lg) 0' }}>
          <Heading as="h2">{translate({id: 'insightsSupplySummary.toc.title', message: 'Contents'})}</Heading>
          <ul>
            <li><Link href="#reserves">{translate({id: 'insightsSupplySummary.toc.reserves', message: 'Reserves Evolution'})}</Link></li>
            <li><Link href="#rewards">{translate({id: 'insightsSupplySummary.toc.rewards', message: 'Distributed Rewards'})}</Link></li>
            <li><Link href="#treasury">{translate({id: 'insightsSupplySummary.toc.treasury', message: 'Treasury Evolution'})}</Link></li>
            <li><Link href="#deposits">{translate({id: 'insightsSupplySummary.toc.deposits', message: 'Deposits'})}</Link></li>
          </ul>
        </div>
      )}

      {/* Reserves Section */}
      {epochData.length > 0 && (
        <div style={{ marginTop: 'var(--site-space-xl)' }}>
          <Divider text={translate({id: 'insightsSupplySummary.reserves.divider', message: 'Reserves Evolution'})} id="reserves" />
          <p>
            The Cardano reserves represent the difference between the maximum supply (45 billion ada) and the total supply in circulation. 
            Reserves were originally defined in the <Link href="/genesis">genesis block</Link> and are gradually released through the reward mechanism, where a portion of each epoch's rewards comes from the reserves.
          </p>
          <p>
            Over time, reserves decrease as ada is distributed to stakeholders through staking rewards. This chart shows how the reserves 
            have evolved (degraded) across the selected epoch range.
          </p>
          {reservesChartData && <LineChartEcharts chartData={reservesChartData} title="Reserves" />}
          {reservesStats && epochData.length > 0 && (
            <div style={{ marginTop: 'var(--site-space-sm)' }}>
              <p>
                <strong>Summary:</strong> Between Epoch <strong>{startEpoch}</strong> ({getEpochDate(startEpoch)}) and Epoch <strong>{endEpoch}</strong> ({getEpochDate(endEpoch)}){' '}
                Reserves {reservesStats.delta < 0 ? 'decreased' : 'increased'} from <strong>{convertLovelacesToAda(reservesStats.first).toLocaleString()} ada</strong>{' '}
                to <strong>{convertLovelacesToAda(reservesStats.last).toLocaleString()} ada</strong>,{' '}
                a change of <strong>{convertLovelacesToAda(Math.abs(reservesStats.delta)).toLocaleString()} ada</strong>{' '}
                ({reservesStats.delta < 0 ? '-' : '+'}{Math.abs(parseFloat(reservesStats.percentChange))}%).
              </p>
              <p style={{ marginTop: 'var(--site-space-sm)' }}>
                <strong>Epoch 606:</strong> In January 2026 the Cardano Mainnet has distributed 50% of the reserves.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Rewards Section */}
      {epochData.length > 0 && (
        <div style={{ marginTop: 'var(--site-space-xl)' }}>
          <Divider text={translate({id: 'insightsSupplySummary.rewards.divider', message: 'Distributed Rewards'})} id="rewards" />
          <p>
            Distributed rewards are composed of two sources: ada taken from the reserves and transaction fees paid by users. 
            These rewards are distributed to various participants in the Cardano ecosystem.
          </p>
          <p>The reward distribution includes:</p>
          <ul>
            <li><strong>a)</strong> Staking rewards to users who delegate their ada</li>
            <li><strong>b)</strong> Margin and fixed fees to Stake Pool Operators (SPOs) for operating the network infrastructure</li>
            <li><strong>c)</strong> A taxation portion that goes to the common treasury to support ecosystem development</li>
          </ul>
          {rewardsChartData && <LineChartEcharts chartData={rewardsChartData} title="Distributed Rewards" yAxisMin={0} yAxisMax={25000000} />}
          <p style={{ marginTop: 'var(--site-space-sm)', fontSize: '0.9rem', color: 'var(--ifm-color-emphasis-600)' }}>
            <em>Note: Detailed breakdown of rewards distribution to users, SPOs, and treasury requires additional data queries.</em>
          </p>
        </div>
      )}

      {/* Treasury Section */}
      {epochData.length > 0 && (
        <div style={{ marginTop: 'var(--site-space-xl)' }}>
          <Divider text={translate({id: 'insightsSupplySummary.treasury.divider', message: 'Treasury Evolution'})} id="treasury" />
          <p>
            The Cardano treasury grows from the taxation portion of each epoch's reward distribution. This cut ensures ongoing 
            funding for ecosystem development, research, and community initiatives.
          </p>
          <p>
            The treasury can also shrink when treasury withdrawals are enacted through governance actions. These withdrawals 
            fund approved proposals and initiatives that benefit the Cardano ecosystem.
          </p>
          {treasuryChartData && <LineChartEcharts chartData={treasuryChartData} title="Treasury" hasSecondYAxis={true} />}
          {treasuryStats && epochData.length > 0 && (
            <div style={{ marginTop: 'var(--site-space-sm)' }}>
              <p>
                <strong>Summary:</strong> Between Epoch <strong>{startEpoch}</strong> ({getEpochDate(startEpoch)}) and Epoch <strong>{endEpoch}</strong> ({getEpochDate(endEpoch)}){' '}
                Treasury {treasuryStats.delta < 0 ? 'decreased' : 'increased'} from <strong>{convertLovelacesToAda(treasuryStats.first).toLocaleString()} ada</strong>{' '}
                to <strong>{convertLovelacesToAda(treasuryStats.last).toLocaleString()} ada</strong>,{' '}
                a change of <strong>{convertLovelacesToAda(Math.abs(treasuryStats.delta)).toLocaleString()} ada</strong>{' '}
                ({treasuryStats.delta < 0 ? '-' : '+'}{Math.abs(parseFloat(treasuryStats.percentChange))}%).
              </p>
              <p>
                Total additions: <strong>{convertLovelacesToAda(treasuryStats.totalAdditions).toLocaleString()} ada</strong> |
                Total withdrawals: <strong>{convertLovelacesToAda(treasuryStats.totalWithdrawals).toLocaleString()} ada</strong>
              </p>
            </div>
          )}

          {/* Treasury Withdrawals List */}
          {filteredWithdrawals.length > 0 && (
            <div style={{ marginTop: 'var(--site-space-lg)' }}>
              <Divider text={translate({id: 'insightsSupplySummary.treasuryWithdrawals.divider', message: 'Treasury Withdrawals in Selected Range'})} id="treasury-withdrawals" />
              <p style={{ marginBottom: 'var(--site-space-sm)' }}>
                Between Epoch <strong>{startEpoch}</strong> ({getEpochDate(startEpoch)}) and Epoch <strong>{endEpoch}</strong> ({getEpochDate(endEpoch)}),{' '}
                <strong>{filteredWithdrawals.length}</strong> Treasury Withdrawal{filteredWithdrawals.length !== 1 ? 's were' : ' was'} enacted and{' '}
                <strong>{convertLovelacesToAda(filteredWithdrawals.reduce((sum, w) => sum + w.amount, 0)).toLocaleString()} ada</strong> was withdrawn.
              </p>
              <div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: 'var(--site-radius-md)' }}>
                <table style={{ display: 'table', width: '100%', margin: 0, borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: 'var(--ifm-color-emphasis-100)', position: 'sticky', top: 0 }}>
                      <th style={{ padding: 'var(--site-space-xs)', textAlign: 'left', borderBottom: '1px solid var(--ifm-color-emphasis-300)' }}>{translate({id: 'insightsSupplySummary.treasuryWithdrawals.table.epoch', message: 'Epoch'})}</th>
                      <th style={{ padding: 'var(--site-space-xs)', textAlign: 'left', borderBottom: '1px solid var(--ifm-color-emphasis-300)' }}>{translate({id: 'insightsSupplySummary.treasuryWithdrawals.table.title', message: 'Title'})}</th>
                      <th style={{ padding: 'var(--site-space-xs)', textAlign: 'right', borderBottom: '1px solid var(--ifm-color-emphasis-300)' }}>{translate({id: 'insightsSupplySummary.treasuryWithdrawals.table.amount', message: 'Amount (ada)'})}</th>
                      <th style={{ padding: 'var(--site-space-xs)', textAlign: 'center', borderBottom: '1px solid var(--ifm-color-emphasis-300)' }}>{translate({id: 'insightsSupplySummary.treasuryWithdrawals.table.explorer', message: 'Explorer'})}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredWithdrawals.map((w, idx) => (
                      <tr key={`${w.proposal_id}-${idx}`} style={{ borderBottom: '1px solid var(--ifm-color-emphasis-200)' }}>
                        <td style={{ padding: 'var(--site-space-xs)' }}>
                          <Link to={`/insights/supply?epoch=${w.epoch}`}>{w.epoch}</Link>
                        </td>
                        <td style={{ padding: 'var(--site-space-xs)' }}>{w.title}</td>
                        <td style={{ padding: 'var(--site-space-xs)', textAlign: 'right' }}>{convertLovelacesToAda(w.amount).toLocaleString()}</td>
                        <td style={{ padding: 'var(--site-space-xs)', textAlign: 'center' }}>
                          <a
                            href={`https://explorer.cardano.org/governance-action/${w.proposal_id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {translate({id: 'insightsSupplySummary.treasuryWithdrawals.table.view', message: 'View'})}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Deposits Section */}
      {epochData.length > 0 && (
        <div style={{ marginTop: 'var(--site-space-xl)' }}>
          <Divider text={translate({id: 'insightsSupplySummary.deposits.divider', message: 'Deposits'})} id="deposits" />
          <p>
            Cardano requires various types of deposits to ensure network security and governance participation. Users register 
            their wallets with a staking key deposit (currently 2 ada per key), Stake Pool Operators register pools with a 
            500 ada deposit, and DReps must also place a deposit to participate in governance.
          </p>
          <p>
            Additionally, governance action deposits (currently 100,000 ada per action) are required when submitting governance 
            proposals. Deposits are also returned when the GA expires. At no point are GA deposits lost. The proposer always receives them back after the action expires or enacts.
          </p>
          <p>
            Stake pool pledge is a separate mechanism where pool operators commit their own ada to their pools. For detailed 
            information about pledge, see the dedicated pledge page (coming soon).
          </p>
          {depositsChartData && <LineChartEcharts chartData={depositsChartData} title="Deposits" />}
          {depositsStats && (
            <div style={{ marginTop: 'var(--site-space-sm)' }}>
              <p>
                <strong>Current Total Deposits:</strong> <strong>{convertLovelacesToAda(depositsStats.total).toLocaleString()} ada</strong>
              </p>
              <ul>
                <li>Stake Deposits: {convertLovelacesToAda(depositsStats.stake).toLocaleString()} ada</li>
                <li>DRep Deposits: {convertLovelacesToAda(depositsStats.drep).toLocaleString()} ada</li>
                <li>Proposal Deposits: {convertLovelacesToAda(depositsStats.proposal).toLocaleString()} ada</li>
              </ul>
            </div>
          )}
        </div>
      )}

      <InsightsFooter />
    </>
  );
}

// ────────────────────────────────────────────────────────────────────────────
//  Page wrapper
// ────────────────────────────────────────────────────────────────────────────
export default function SupplySummaryPage() {
  return (
    <InsightsLayout meta={meta}>
      <OpenGraphInfo {...meta.og} />
      <PageContent />
    </InsightsLayout>
  );
}

