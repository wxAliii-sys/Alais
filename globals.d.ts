declare module "*.css";

declare module "qrcode" {
  type QrOptions = {
    width?: number;
    margin?: number;
    errorCorrectionLevel?: "L" | "M" | "Q" | "H";
    color?: { dark?: string; light?: string };
    type?: "svg" | "terminal" | "utf8";
  };
  const QRCode: {
    toDataURL(text: string, options?: QrOptions): Promise<string>;
    toString(text: string, options?: QrOptions): Promise<string>;
  };
  export default QRCode;
}
