import { type ComponentProps } from 'react'
import { TripMap } from './TripMap'

export function LazyTripMap(props: ComponentProps<typeof TripMap>) {
  return <TripMap {...props} />
}
