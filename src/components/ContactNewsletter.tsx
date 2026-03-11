"use client"

import { useState } from "react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

import {
  Send,
  Phone,
  Check,
  Loader2,
  Shield
} from "lucide-react"

interface FormData {
  name: string
  email: string
  phone: string
  company: string
  message: string
}

export default function ContactNewsletter() {

  const [formData,setFormData] = useState<FormData>({
    name:"",
    email:"",
    phone:"",
    company:"",
    message:""
  })

  const [loading,setLoading] = useState(false)
  const [success,setSuccess] = useState(false)

  const [newsletterEmail,setNewsletterEmail] = useState("")
  const [newsletterLoading,setNewsletterLoading] = useState(false)
  const [newsletterSuccess,setNewsletterSuccess] = useState(false)

  async function handleSubmit(e:React.FormEvent){
    e.preventDefault()

    setLoading(true)

    await new Promise(res=>setTimeout(res,2000))

    setLoading(false)
    setSuccess(true)

    setTimeout(()=>{
      setSuccess(false)
      setFormData({
        name:"",
        email:"",
        phone:"",
        company:"",
        message:""
      })
    },3000)
  }

  async function handleNewsletter(e:React.FormEvent){
    e.preventDefault()

    if(!newsletterEmail) return

    setNewsletterLoading(true)

    await new Promise(res=>setTimeout(res,1500))

    setNewsletterLoading(false)
    setNewsletterSuccess(true)

    setTimeout(()=>setNewsletterSuccess(false),3000)
  }

  return (
<section className="bg-[#f5f2eb] py-24">

<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">

{/* LEFT FORM */}

<motion.div
initial={{opacity:0,x:-40}}
whileInView={{opacity:1,x:0}}
viewport={{once:true}}
transition={{duration:0.6}}
>

<Card className="shadow-xl border-0 rounded-2xl">

<CardContent className="p-10">

<Badge className="bg-lime-100 text-[#0a3d2e] uppercase tracking-wide text-xs" style={{ fontFamily: "var(--font-cormorant), serif" }}>
Wealth Management Consultation
</Badge>

<h2
className="text-4xl mt-4 text-[#0a3d2e] font-semibold"
style={{fontFamily:"var(--font-cormorant), serif"}}
>
Consult With Wealth Advisors
</h2>

<p className="text-muted-foreground mt-3 leading-relaxed" style={{ fontFamily: "Montserrat, sans-serif" }}>
Schedule a confidential consultation with our experts to explore
real estate private equity, precious metals strategies,
and alternative investment opportunities for sophisticated investors.
</p>

<div className="flex items-center gap-3 text-sm text-muted-foreground mt-6">

<div className="flex items-center gap-2">
<Shield size={16}/>
Confidential
</div>

<Separator orientation="vertical" className="h-4"/>

<div>Response within 24 hours</div>

</div>

<form onSubmit={handleSubmit} className="space-y-5 mt-8">

<div className="grid md:grid-cols-2 gap-4">

<Input
placeholder="Full name"
value={formData.name}
onChange={(e)=>setFormData({...formData,name:e.target.value})}
required
className="font-normal"
style={{ fontFamily: "Inter, sans-serif" }}
/>

<Input
type="email"
placeholder="Email address"
value={formData.email}
onChange={(e)=>setFormData({...formData,email:e.target.value})}
required
className="font-normal"
style={{ fontFamily: "Inter, sans-serif" }}
/>

</div>

<div className="grid md:grid-cols-2 gap-4">

<Input
placeholder="Phone number"
value={formData.phone}
onChange={(e)=>setFormData({...formData,phone:e.target.value})}
required
className="font-normal"
style={{ fontFamily: "Inter, sans-serif" }}
/>

<Input
placeholder="Company / Organization"
value={formData.company}
onChange={(e)=>setFormData({...formData,company:e.target.value})}
required
className="font-normal"
style={{ fontFamily: "Inter, sans-serif" }}
/>

</div>

<Textarea
placeholder="Tell us about your investment goals"
rows={4}
value={formData.message}
onChange={(e)=>setFormData({...formData,message:e.target.value})}
className="font-normal"
style={{ fontFamily: "Inter, sans-serif" }}
/>

<Button
type="submit"
size="lg"
disabled={loading || success}
className="w-full bg-lime-400 text-[#0a3d2e] hover:bg-lime-300 rounded-full text-base font-semibold flex items-center justify-center gap-2"
style={{ fontFamily: "var(--font-cormorant), serif" }}
>

{loading && <Loader2 className="animate-spin"/>}

{success ? (
<>
<Check size={18}/>
Request Sent
</>
) : (
"Schedule Consultation"
)}

</Button>

</form>

<p className="text-center text-sm text-muted-foreground mt-6">

Prefer to speak directly?

<a
href="tel:+11015000200"
className="font-semibold text-[#0a3d2e] underline ml-1"
>
+1 (101) 500-0200
</a>

</p>

</CardContent>

</Card>

</motion.div>

{/* RIGHT IMAGE */}

<motion.div
initial={{opacity:0,x:40}}
whileInView={{opacity:1,x:0}}
viewport={{once:true}}
transition={{duration:0.6,delay:0.2}}
className="relative rounded-2xl overflow-hidden"
>

<img
src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1974&q=80"
className="w-full h-full object-cover"
/>

<div className="absolute bottom-6 left-6 right-6">

<Card className="bg-white/95 backdrop-blur-md shadow-xl border-0">

<CardContent className="flex items-center gap-4 p-4">

<div className="bg-lime-400 w-12 h-12 rounded-full flex items-center justify-center">

<Phone size={20} className="text-[#0a3d2e]"/>

</div>

<div>

<p className="font-semibold text-[#0a3d2e]">
Speak directly with our advisors
</p>

<p className="text-sm text-muted-foreground">
Available Monday – Friday
</p>

</div>

</CardContent>

</Card>

</div>

</motion.div>

</div>

{/* NEWSLETTER */}

<motion.div
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
viewport={{once:true}}
transition={{duration:0.6,delay:0.4}}
className="max-w-7xl mx-auto mt-20 px-6"
>

<Card className="bg-gradient-to-r from-[#0a3d2e] to-[#0f4d3a] border-0 rounded-3xl overflow-hidden shadow-2xl">

<CardContent className="p-12">

<div className="grid lg:grid-cols-2 gap-12 items-center">

<div>

<Badge className="bg-lime-400/20 text-lime-400 border-lime-400/30 text-xs font-semibold uppercase tracking-wider mb-4" style={{ fontFamily: "var(--font-cormorant), serif" }}>
Exclusive Insights
</Badge>

<h3 className="text-white text-3xl lg:text-4xl font-bold mb-4">
Get Monthly <span className="text-lime-400">Investor Intelligence</span>
</h3>

<p className="text-white/80 text-lg leading-relaxed mb-6" style={{ fontFamily: "Montserrat, sans-serif" }}>
Join 10,000+ investors receiving curated market analysis, 
portfolio strategies, and exclusive alternative investment opportunities.
</p>

<div className="flex items-center gap-6 text-white/70 text-sm">

<div className="flex items-center gap-2">
<Check size={16} className="text-lime-400"/>
Weekly market updates
</div>

<div className="flex items-center gap-2">
<Check size={16} className="text-lime-400"/>
Exclusive opportunities
</div>

</div>

<div className="flex items-center gap-6 text-white/70 text-sm mt-4">

<div className="flex items-center gap-2">
<Check size={16} className="text-lime-400"/>
Portfolio strategies
</div>

<div className="flex items-center gap-2">
<Check size={16} className="text-lime-400"/>
No spam, ever
</div>

</div>

</div>

<div>

<form
onSubmit={handleNewsletter}
className="space-y-4"
>

<Input
type="email"
placeholder="Enter your professional email"
value={newsletterEmail}
onChange={(e)=>setNewsletterEmail(e.target.value)}
className="h-14 bg-white/10 border-white/20 text-white placeholder-white/50 text-base rounded-xl font-normal"
required
style={{ fontFamily: "Inter, sans-serif" }}
/>

<Button
type="submit"
size="lg"
className="w-full h-14 bg-lime-400 text-[#0a3d2e] hover:bg-lime-300 rounded-xl text-base font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
style={{ fontFamily: "var(--font-cormorant), serif" }}
>

{newsletterLoading ? (
<>
<Loader2 className="animate-spin"/>
Subscribing...
</>
) : newsletterSuccess ? (
<>
<Check/>
Successfully Subscribed!
</>
) : (
<>
<Send/>
Subscribe to Insights
</>
)}

</Button>

<p className="text-white/60 text-xs text-center">
Join 10,000+ sophisticated investors. Unsubscribe anytime.
</p>

</form>

</div>

</div>

</CardContent>

</Card>

</motion.div>

</section>
  )
}