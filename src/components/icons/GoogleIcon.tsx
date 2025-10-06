import type { SVGProps } from "react";

export function GoogleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>Google</title>
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.62 1.62-4.55 1.62-3.87 0-7-3.13-7-7s3.13-7 7-7c2.25 0 3.67.87 4.55 1.7l2.4-2.4C18.3 1.99 15.7.02 12.48.02c-6.18 0-11.2 5.02-11.2 11.2s5.02 11.2 11.2 11.2c6.66 0 10.92-4.66 10.92-11.2 0-.75-.08-1.48-.2-2.18h-8.24z" fill="currentColor"/>
    </svg>
  );
}
