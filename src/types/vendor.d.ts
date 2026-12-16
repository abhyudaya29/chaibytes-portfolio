// three@0.134 and vanta ship no type declarations.
declare module "three";
declare module "vanta/dist/vanta.net.min" {
  const NET: (opts: Record<string, unknown>) => { destroy: () => void; resize?: () => void };
  export default NET;
}
declare module "vanta/dist/vanta.topology.min" {
  const TOPOLOGY: (opts: Record<string, unknown>) => { destroy: () => void; resize?: () => void };
  export default TOPOLOGY;
}
