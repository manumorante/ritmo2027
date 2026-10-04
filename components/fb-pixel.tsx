import Script from 'next/script'
import { analytics } from '@/config/analytics'
import { links } from '@/config/links'

export default function FBPixel() {
  return (
    <>
      <Script id="facebook-pixel">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'${links.facebookPixelScriptSrc}');

fbq('init', '${analytics.facebookPixelId}');
fbq('track', 'PageView');
`}
      </Script>

      <noscript>
        {/* biome-ignore lint/performance/noImgElement: tracking pixel noscript fallback */}
        <img
          height="1"
          width="1"
          alt="facebook-pixel"
          src="${links.facebookPixelNoScriptBase}?id=${analytics.facebookPixelId}&ev=PageView&noscript=1"
        />
      </noscript>
    </>
  )
}
