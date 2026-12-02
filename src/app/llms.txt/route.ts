import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export async function GET() {
  const siteUrl = SITE_URL;
  const posts = getAllPosts("en");

  const postList = posts
    .map((p) => `- [${p.title}](${siteUrl}/blog/${p.slug}) (${p.date})`)
    .join("\n");

  const content = `# Sienovo International

> Electronics technology solutions provider: custom embedded hardware, firmware and manufacturing for equipment makers.

## About

Sienovo is an electronics technology solutions provider. We do not primarily sell catalog products; we design and build the electronics inside other companies' equipment. One team covers requirement review, schematic and PCB design, firmware and BSP, mechanical and enclosure design, compliance testing, and manufacturing.

## Services

- Custom hardware design (ODM): boards, modules, fanless computers, panel PCs, adapted from 400+ existing designs or designed from scratch
- Firmware, BSP and OS bring-up: Linux, QNX, VxWorks, Windows Embedded, RTOS
- Mechanical and enclosure design
- Compliance and reliability testing with an in-house EMC lab
- Manufacturing and quality control on our own SMT line
- Long-lifecycle supply and spares

## Industries

Rail transit, power and energy (substation, DCS, wind), oil and gas, medical devices, logistics and industrial automation, and edge AI vision.

## Technology

- Processors: x86 (Intel and custom low-power SoCs), ARM and DSP+ARM (TI), FPGA (Xilinx and Chinese-made alternatives), AI accelerators
- Form factors: PC/104, 3.5-inch SBC, COM Express, SOM modules and carrier boards, PICMG cards, fanless box computers, panel PCs
- Wide-temperature designs down to -55 C and up to +105 C; x86 boards under 3 W

## Reference Platforms

Existing hardware that can be used as is or adapted, including the INT-AIBOX edge AI analytics boxes (up to 8/16 channels, 40+ built-in algorithms), IoT gateways, AI servers and industrial controllers.

## Key Pages

- [Home](${siteUrl}) — Services, industries, case studies, reference platforms
- [Blog](${siteUrl}/blog) — Technical articles on embedded systems, edge AI, FPGA, ARM platforms
- [RSS Feed](${siteUrl}/blog/rss.xml)

## Technical Blog (${posts.length} articles)

Topics include: embedded systems, ARM+FPGA solutions, industrial computing, edge AI, CODESYS automation, VPX bus architectures, NI instrument replacements, medical devices, smart cameras, AGV controllers, and domestic chip alternatives.

${postList}

## Contact

- Email: collin.liu@sienovo.cn
- WhatsApp: +86 187 1868 8532
- WeChat: xinmai002leo
- YouTube: https://www.youtube.com/@sienovo
- Website: ${siteUrl}
- Address: 600 California St, San Francisco, CA 94108
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
