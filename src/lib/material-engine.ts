import type {Settings} from "./studio";
/** Shared physical parameters; CSS uses the same calibrated material name and lighting. */
export const materials={
 cotton:{roughness:.89,bump:.022,sheen:.16,coat:0},
 satin:{roughness:.46,bump:.006,sheen:.72,coat:.24},
 velvet:{roughness:.97,bump:.017,sheen:.95,coat:0},
 vellum:{roughness:.66,bump:.004,sheen:.12,coat:.13}
} as const;
export function materialProfile(material:Settings["effects"]["material"]){return materials[material]}
