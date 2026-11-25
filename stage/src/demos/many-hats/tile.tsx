import allie from './hats/allie.png'
import charlie from './hats/charlie.png'
import echo from './hats/echo.png'
import finn from './hats/finn.png'
import liza from './hats/liza.png'
import luke from './hats/luke.png'
import sentry from './hats/sentry.png'
import './tile.css'

// Shared bits for the Many Hats decision tiles.
export const HATS = { liza, luke, charlie, echo, allie, finn, sentry }
export type Who = keyof typeof HATS
export const TileHat = ({ who, size = 28, style }: { who: Who; size?: number; style?: React.CSSProperties }) => (
  <img className="mt-hat" src={HATS[who]} width={size} height={size} alt="" style={style} />
)
