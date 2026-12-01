import { BICEPS_PATH } from '../lib/brand-mark.js'

export default function RitmBrand({ compact = false }) {
  return <span className={'ritm-brand' + (compact ? ' compact' : '')} aria-label="RITM">
    <svg viewBox="96 96 320 320" aria-hidden="true"><path d={BICEPS_PATH} fill="currentColor" fillRule="evenodd" /></svg><span>RITM</span>
  </span>
}
