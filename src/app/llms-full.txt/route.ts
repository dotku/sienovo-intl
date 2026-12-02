import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export async function GET() {
  const siteUrl = SITE_URL;
  const posts = getAllPosts("en");

  const postSections = posts
    .map(
      (p) => `## ${p.title}

- URL: ${siteUrl}/blog/${p.slug}
- Date: ${p.date}
- Tags: ${p.tags.join(", ") || "none"}

${p.content.substring(0, 1000)}

---`
    )
    .join("\n\n");

  const content = `# Sienovo International — Full Content

> Electronics technology solutions provider: custom embedded hardware, firmware and manufacturing for equipment makers.
> Website: ${siteUrl}

## Company Overview

Sienovo is an electronics technology solutions provider. We design and build the electronics inside other companies' equipment: custom boards, modules, fanless computers and panel PCs, together with firmware, enclosure design, compliance testing and manufacturing. We serve equipment makers in rail transit, power and energy, oil and gas, medical devices, logistics and automation, and edge AI vision.

### Services

- Custom hardware design (ODM), adapted from 400+ existing designs or from scratch
- Firmware, BSP and OS bring-up (Linux, QNX, VxWorks, Windows Embedded, RTOS)
- Mechanical and enclosure design
- Compliance and reliability testing with an in-house EMC lab
- Manufacturing on our own SMT line under an ISO 9001 quality system
- Long-lifecycle supply and spares

### Reference Platform: INT-AIBOX-P-8

The INT-AIBOX-P-8 is an Intelligent Edge AI Analytics Box featuring:
- **Processor**: Domestic TPU CV186AH
- **AI Performance**: 7.2 TOPS INT8
- **Video Channels**: 8-channel HD video analytics
- **AI Algorithms**: 40+ built-in algorithms including object detection, face recognition, behavior analysis, vehicle analytics
- **Connectivity**: Ethernet, RS485, GPIO, USB, HDMI
- **Power**: Low-power design suitable for edge deployment
- **Use Cases**: Smart city, industrial inspection, traffic monitoring, perimeter security, retail analytics

### Application Scenarios
- Traffic management and vehicle analytics
- Factory floor monitoring and safety compliance
- Perimeter intrusion detection
- Retail footfall and behavior analysis
- Smart campus and building management
- Agricultural monitoring

## Contact Information

- Email: collin.liu@sienovo.cn
- WhatsApp: +86 187 1868 8532
- WeChat: xinmai002leo
- YouTube: https://www.youtube.com/@sienovo
- Demo: https://calendly.com/sienovo
- Address: 600 California St, San Francisco, CA 94108

---

# Blog Articles (${posts.length} total)

${postSections}
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
