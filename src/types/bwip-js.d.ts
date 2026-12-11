declare module "bwip-js" {
  const bwipjs: {
    toCanvas(canvas: HTMLCanvasElement, options: Record<string, string | number | boolean>): HTMLCanvasElement;
  };
  export default bwipjs;
}
