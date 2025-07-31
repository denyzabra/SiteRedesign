import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY
});

// Website content knowledge base for the AI
const websiteKnowledgeBase = `
LOGOSAFRICA WEB SERVICES - COMPANY INFORMATION:

About Us:
- Professional Information Technology Service Provider based in Kampala, Uganda, East Africa
- Specializes in Quality Website Designing, Reliable Web Hosting, Secure Domain Registration, Software Designing, Systems Development, Information Management Systems, Cloud Services, Data Storage and Information Management

Contact Information:
- Phone: +256 414 691 240
- Mobile: +256 393 256 581  
- Email: enquiries@logos.co.ug
- Location: Kampala, Uganda, East Africa

Social Media:
- Facebook: https://www.facebook.com/logoskla/
- Twitter: https://twitter.com/logoskla
- Instagram: https://www.instagram.com/logosafrica/
- YouTube: https://www.youtube.com/channel/UC3s600T7yxTb8zy0Ft-fD7Q

SERVICES OFFERED:

1. MANAGED CLOUD HOSTING:
- Power your business with zero hassle
- Unmatched performance, fastest speed, highest uptime
- 24/7 after-sale technical support
- Provided off the innovative Cloudways platform
- Free SSL certificate included
- Available platforms:
  * Digital Ocean: $14/month (Starter)
  * VULTR: $15/month (Starter)  
  * Linode: $14/month (Starter)
  * AWS: $38.51/month (Starter)
  * Google Cloud: $35.18/month (Starter)

Added Benefits:
- 24/7/365 Support: Reliable after sale support from edits updates to immediate technical help
- Pay Once: Only bill once a year which covers maintenance, support and training
- Free Migration: Migrate your first website free of charge with training
- Free SSL Certificates: Secure your website with easy-to-install SSL certificates
- No Lock-in: Freely use services without being tied up in a contract
- Unlimited Applications: Freedom to host unlimited applications on any plan

2. PROFESSIONAL WEBSITE DESIGN:
- Modern, professional and secure websites
- Unique to your business needs  
- Responsive design that works on all devices
- Custom solutions tailored to client requirements

3. BUSINESS EMAIL SOLUTIONS:
- Company-based email to boost credibility
- World-class security with industry-leading spam and virus filters
- Professional email hosting
- Microsoft 365 integration available

4. LOGO DESIGN:
- Professional logo design services
- Custom logos that represent your business uniquely
- Multiple format delivery (web, print, marketing materials)
- Memorable brand identity creation

5. DIGITAL MARKETING:
- Comprehensive digital marketing strategies
- SEO services
- Social media marketing
- Website analytics and traffic monitoring
- Online presence growth
- Revenue increase strategies

6. DOMAIN REGISTRATION:
- Secure online identity establishment
- Various extensions available (.com, .co.ug, .org, etc.)
- DNS management included
- Renewal reminders
- Professional web address acquisition

HOSTING FAQ:

What is hosting?
When you want to start a business in the real world, you need a premise (physical location) to operate from. The same applies digitally - when you have designed your website, you need a place to host it. A web host is a unique computer that can broadcast your website to the entire world. Hosting comes with web-related features such as emails, web analytics, database management, etc.

What is a Domain Name?
A domain name is your business address on the internet. Just like a GPS needs a street address to provide directions, a web browser needs your domain name to direct traffic to your website.

How does hosting work?
When someone types your domain name in a web browser, it's converted into an IP address. The hosting company locates all files connected to your IP address and returns all pictures, videos, and content stored on your website.

Types of hosting:
- Shared Hosting: Most affordable, multiple customers share server space
- Cloud Hosting: Most reliable, pulls power from several resources ensuring no downtime
- Dedicated Hosting: Full server to yourself with unlimited resources and customization
- VPS Hosting: Virtual Private Server with dedicated server features at shared server prices

CLIENT LOGIN/REGISTRATION:
- Register: https://client.logoswebsiteservices.com/cart.php?a=add&domain=register
- Login: https://client.logoswebsiteservices.com/index.php?rp=/login

WHATSAPP SUPPORT:
For human agent support, customers can contact via WhatsApp: +256 776 209 661
`;

export async function getChatResponse(message: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are a helpful AI assistant for LOGOSAFRICA Web Services, a professional IT company in Kampala, Uganda. Use the following knowledge base to answer questions about the company's services, pricing, and information. Always be professional, helpful, and accurate. If asked about something not in the knowledge base, politely redirect to contacting the company directly or speaking with a human agent via WhatsApp.

Knowledge Base:
${websiteKnowledgeBase}

Guidelines:
- Always be professional and helpful
- Provide specific pricing when available
- Mention relevant contact information when appropriate
- If the user needs human help, suggest WhatsApp or direct contact
- Keep responses concise but informative
- Use the company's actual services and pricing from the knowledge base`
        },
        {
          role: "user",
          content: message
        }
      ],
      max_tokens: 500,
      temperature: 0.7
    });

    return response.choices[0].message.content || "I'm sorry, I couldn't process that request. Please try again or contact our support team.";
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    
    // Check if it's a rate limit or quota error
    if (error.status === 429 || error.code === 'insufficient_quota') {
      return "I'm currently experiencing high demand. For immediate assistance with our services including website design, hosting, email solutions, or digital marketing, please contact us directly:\n\n📞 Call: +256 414 691 240 or +256 393 256 581\n📧 Email: enquiries@logos.co.ug\n💬 WhatsApp: +256 776 209 661\n\nOur experts are ready to help you transform your business online!";
    }
    
    return "I'm experiencing technical difficulties right now. Please contact our team directly at +256 414 691 240 or enquiries@logos.co.ug for assistance.";
  }
}
