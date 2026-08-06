import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({variable:"--font-geist",subsets:["latin"]});
const mono = Geist_Mono({variable:"--font-mono",subsets:["latin"]});

export const metadata: Metadata = {
 title:"Issueflow — Issue Management Dashboard",
 description:"Create a private issue management workspace around your own projects, team, and workflow.",
 icons:{icon:"/favicon.svg"},
 metadataBase:new URL("https://issueflow.openai.app"),
 openGraph:{title:"Issueflow",description:"Your workspace. Your way.",images:[{url:"/og.png",width:1200,height:630}]},
 twitter:{card:"summary_large_image",title:"Issueflow",description:"Your workspace. Your way.",images:["/og.png"]},
};

export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${geist.variable} ${mono.variable}`}>{children}</body></html>}
