import Script from 'next/script'
import { analytics } from '@/config/analytics'
import { links } from '@/config/links'

export default function MailerLiteUniversal() {
  return (
    <Script id="mailer-lite-universal">
      {`(function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[])
    .push(arguments);},l=d.createElement(e),l.async=1,l.src=u,
    n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})
    (window,document,'script','${links.mailerLiteUniversalScriptSrc}','ml');
    ml('account', '${analytics.mailerLiteAccountId}');`}
    </Script>
  )
}
