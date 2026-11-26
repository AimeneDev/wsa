/** Design / Houdini params shared with the worker schema.

Cuisine-only fields remain for backward compatibility; `system_type`
selects aluminium / mdf / dressing / cuisine fabrication rules.
*/

export type SystemType = "cuisine" | "aluminium" | "mdf" | "dressing";

export const SYSTEM_TYPES: SystemType[] = [
  "cuisine",
  "aluminium",
  "mdf",
  "dressing",
];

export const SYSTEM_TYPE_LABELS: Record<SystemType, string> = {
  cuisine: "Cuisine",
  aluminium: "Aluminium",
  mdf: "MDF",
  dressing: "Dressing",
};

export type KitchenParams = {
  system_type: SystemType;
  roof_height: number;
  windows_height: number;
  first_window_placement: number;
  second_window_placement: number;
  door_placement: number;
  dist: number;
  concrete_thickness: number;
  concrete_height: number;
  gap_space: number;
  sink_px: number;
  sink_pz: number;
  cabinet_count: number;
  cabinet_width: number;
  cabinet_height: number;
  cabinet_depth: number;
  cabinet_type: number;
  framesize: number;
  add_shelf: boolean;
};

/** @deprecated Prefer KitchenParams — kept as an alias for older imports. */
export type DesignParams = KitchenParams;

export const DEFAULT_KITCHEN_PARAMS: KitchenParams = {
  system_type: "cuisine",
  roof_height: 2.8,
  windows_height: 1.0,
  first_window_placement: 0.076,
  second_window_placement: 0.245,
  door_placement: 0.366,
  dist: 8.0,
  concrete_thickness: 0.6,
  concrete_height: 0.9,
  gap_space: 0.05,
  sink_px: 0.951,
  sink_pz: 0.48,
  cabinet_count: 3,
  cabinet_width: 0.8,
  cabinet_height: 0.8,
  cabinet_depth: 0.8,
  cabinet_type: 3,
  framesize: 0.02,
  add_shelf: false,
};

export function mergeKitchenParams(
  overrides?: Partial<KitchenParams> | null,
): KitchenParams {
  const merged = { ...DEFAULT_KITCHEN_PARAMS, ...(overrides ?? {}) };
  if (!SYSTEM_TYPES.includes(merged.system_type)) {
    merged.system_type = "cuisine";
  }
  return merged;
}
