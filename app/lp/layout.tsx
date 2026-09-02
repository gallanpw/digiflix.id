import Script from "next/script";

// Landing pages for Facebook Ads traffic. Deliberately outside (public) —
// no Navbar/Footer, no links out to other routes, so ad spend doesn't leak
// to browsing. Facebook Pixel base script is scoped to this tree only
// (not the whole site) so PageView noise from organic traffic doesn't mix
// with ad-campaign data. See AGENTS.md "Facebook Ads landing pages".
const pixelId = process.env.NEXT_PUBLIC_FB_PIXEL_ID;

const pixelInitScript = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${pixelId}');
fbq('track', 'PageView');
`;

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {pixelId && (
        <Script id="fb-pixel" strategy="afterInteractive">
          {pixelInitScript}
        </Script>
      )}
      <main className="min-h-screen">{children}</main>
    </>
  );
}
