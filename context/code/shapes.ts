/** The one cut. Every Growth icon is a square or tag with corners cut at 45°. No rounded corners anywhere. */
export const cut = {
  /** Square plate, top-left and bottom-right cut by c. */
  chamfer: (s: number, c: number) => `M${c} 0H${s}V${s - c}L${s - c} ${s}H0V${c}Z`,
  chamferRect: (w: number, h: number, c: number) => `M${c} 0H${w}V${h - c}L${w - c} ${h}H0V${c}Z`,
  /** Leans forward: S at the base, number at the tip. */
  slant: (s: number) => `M${s * 0.3} 0H${s}V${s * 0.28}L${s * 0.48} ${s}H0V${s * 0.3}Z`,
  /** Extruded block; d = depth as a share of the size. */
  extrude: (s: number, d: number) => `M0 ${s * d}L${s * d} 0H${s}V${s * (1 - d)}L${s * (1 - d)} ${s}H0Z`,
  /** Word tag. */
  tag: (w: number, h: number) => `M${w * 0.12} 0H${w}V${h * 0.68}L${w * 0.55} ${h}H0V${h * 0.38}Z`,
  sptBlock: 'M90 0H290V120L200 210H0V90Z',
}

/** Archivo ascent: distance from the top of a Figma text box to the baseline, as a share of font size. */
export const ASCENT = 0.878
