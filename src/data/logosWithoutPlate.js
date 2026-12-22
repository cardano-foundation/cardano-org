// Logos that LogoTile shows without the light plate in dark mode. They bring
// their own background, which would show light corners around it, or their
// colors are too pale for the plate. Every other logo gets the plate, so a new
// dark logo stays visible without an entry here.
const LOGOS_WITHOUT_PLATE = new Set([
  "/img/app-icons/arp-radio.webp",
  "/img/app-icons/blocksign.svg",
  "/img/app-icons/bodega.png",
  "/img/app-icons/cardano-governance-voting-tool.png",
  "/img/app-icons/cardano-tools-io.png",
  "/img/app-icons/cnftlab-party.png",
  "/img/app-icons/continuity-token.svg",
  "/img/app-icons/daedalus.svg",
  "/img/app-icons/dano-finance.png",
  "/img/app-icons/dexhunter.svg",
  "/img/app-icons/djed.png",
  "/img/app-icons/empowa.png",
  "/img/app-icons/finest.png",
  "/img/app-icons/fluidtoken.png",
  "/img/app-icons/iagon.png",
  "/img/app-icons/indy.png",
  "/img/app-icons/minswap.svg",
  "/img/app-icons/muesliswap.webp",
  "/img/app-icons/palmyra.png",
  "/img/app-icons/pool-pm.png",
  "/img/app-icons/splash.svg",
  "/img/app-icons/strike.png",
  "/img/app-icons/sundae-treasury.svg",
  "/img/app-icons/super-cardano.png",
  "/img/app-icons/surflending.png",
  "/img/app-icons/vyfinance.png",
  "/img/app-icons/wanbridge.svg",
  "/img/exchanges/binance.svg",
  "/img/exchanges/bison.svg",
  "/img/exchanges/bitpanda.png",
  "/img/exchanges/hoyabit.png",
  "/img/exchanges/paribu.png",
]);

export default LOGOS_WITHOUT_PLATE;
