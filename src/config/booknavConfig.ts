import type { BooknavGroup, BooknavPageConfig } from "../types/booknavConfig";

// 书签导航页面配置
export const booknavPageConfig: BooknavPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "",

	// favicon 自动获取配置
	favicon: {
		// 书签未填写 icon 时，是否自动获取目标站点的 favicon 图标
		enabled: true,

		// favicon 接口地址，{domain} 为占位符，会被替换成目标站点域名
		// 更换接口只需保证地址里含有 {domain}，例如：
		//   https://a.favicon.im/{domain}
		//   https://favicon.im/{domain}
		api: "https://a.favicon.im/{domain}",
	},
};

// 书签导航配置
// 每个数组项是一个分类组，分类组内的 items 是该分类下的书签
export const booknavConfig: BooknavGroup[] = [
	{
		id: "web",
		name: "应用",
		icon: "material-symbols:home-outline-rounded",
		desc: "我的个人应用",
		weight: 100,
		items: [
			{
				title: "博客图床",
				url: "https://blog-imgbed.sooday.dpdns.org/",
				desc: "我的博客图片床服务",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/UzKt3Ikv.webp",
				weight: 10,
			},
			{
				title: "Memos",
				url: "https://memos.sooday.dpdns.org/",
				desc: "我的个人笔记服务",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/LXBJdJGv.webp",
				weight: 9,
			},
			{
				title: "域名",
				url: "https://cloudflare-workers-countdown.sooday.dpdns.org",
				desc: "域名倒计时工具",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/YD1ciUHv.webp",
				weight: 1,
			},
			{
				title: "音乐转换",
				url: "https://music-conversion.sooday.dpdns.org/",
				desc: "音乐转换工具",
				icon: "https://cloudflare-imgbed.sooday.dpdns.org/file/图标/DyTWiTd7.webp",
				weight: 10,
			},
			{
				title: "临时邮箱",
				url: "https://cloudflare-temp-email.sooday.dpdns.org/",
				desc: "临时邮箱服务",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/6er8MTuK.webp",
				weight: 10,
			},
			{
				title: "2FA",
				url: "https://2fa-html.sooday.dpdns.org/",
				desc: "2FA 服务",
				icon: "https://cloudflare-imgbed.sooday.dpdns.org/file/图标/WQx4L0NO.webp",
				weight: 10,
			},
			{
				title: "OpenListNext",
				url: "https://openlistnext.sooday.dpdns.org",
				desc: "网盘聚合",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/uB1qo0BL.webp",
				weight: 10,
			},
		],
	},
	{
		id: "ai",
		name: "Ai",
		icon: "mingcute:ai-line",
		desc: "Ai 相关资源",
		weight: 90,
		items: [
			{
				title: "TapNow",
				url: "https://app.tapnow.media",
				desc: "视频工作流",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/f3Wl6Fna.webp",
				weight: 10,
			},
			{
				title: "LibTV",
				url: "https://www.liblib.tv/",
				desc: "视频工作流",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/idPoACoV.webp",
				weight: 10,
			},
			{
				title: "即梦",
				url: "https://jimeng.jianying.com/ai-tool/home",
				desc: "图片，视频生成",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/KJYP3VQs.webp",
				weight: 10,
			},
			{
				title: "可灵",
				url: "https://klingai.com/app",
				desc: "图片，视频生成",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/o2oQvuBO.webp",
				weight: 10,
			},
			{
				title: "Liblib",
				url: "https://www.liblib.art/",
				desc: "图片生成",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/SfaNcelU.webp",
				weight: 10,
			},
			{
				title: "腾讯混元3D",
				url: "https://3d.hunyuan.tencent.com/login?redirect_url=https%3A%2F%2F3d.hunyuan.tencent.com%2Fapply%3Fsid%3D00bee2c3-256d-4ead-8f87-8ae85c436daa",
				desc: "3D生成",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/b603Ykj9.webp",
				weight: 10,
			},
			{
				title: "Tripo",
				url: "https://www.tripo3d.ai/",
				desc: "3D生成",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/i5XKuf3i.webp",
				weight: 10,
			},
			{
				title: "Deepseek",
				url: "https://www.deepseek.com/",
				desc: "语言模型",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/qMm6u1pz.webp",
				weight: 10,
			},
			{
				title: "智谱清言",
				url: "https://chatglm.cn",
				desc: "语言模型",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/g8Lcwwi3.webp",
				weight: 10,
			},
			{
				title: "OpenRouter",
				url: "https://openrouter.ai/",
				desc: "模型api",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/JUlOnKLf.webp",
				weight: 10,
			},
			{
				title: "AiHubMix",
				url: "https://inferera.com/",
				desc: "模型api",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/eTdNd1b2.webp",
				weight: 10,
			},
			{
				title: "Cherry Studio",
				url: "https://cherryai.com/",
				desc: "AI工作台",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/UYU1SNw6.webp",
				weight: 10,
			},
		],
	},
	{
		id: "Material",
		name: "素材",
		icon: "material-symbols:books-movies-and-music-outline-rounded",
		desc: "素材网站",
		weight: 80,
		items: [
			{
				title: "曲多多",
				url: "https://haifanwu.com/library",
				desc: "音乐",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/EadjuLKF.webp",
				weight: 10,
			},
			{
				title: "预告片世界",
				url: "https://www.6huo.com/",
				desc: "预告片",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/73zxOMuZ.webp",
				weight: 9,
			},
			{
				title: "33台词",
				url: "https://33tc.net/",
				desc: "影视台词",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/VB94O6Jw.svg+xml",
				weight: 1,
			},
			{
				title: "影视飓风",
				url: "https://www.ysjf.com",
				desc: "影视飓风官网",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/K7bRM6Bs.svg+xml",
				weight: 10,
			},
			{
				title: "模之屋",
				url: "https://www.aplaybox.com/",
				desc: "3D",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/3t8FdkFC.webp",
				weight: 10,
			},
			{
				title: "Poly Haven",
				url: "https://polyhaven.com/",
				desc: "公共3D资源库",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/Dubnyp3U.webp",
				weight: 10,
			},
		],
	},
	{
		id: "tools",
		name: "工具",
		icon: "material-symbols:build-outline-rounded",
		desc: "工具",
		weight: 80,
		items: [
			{
				title: "Cloudflare",
				url: "https://dash.cloudflare.com/",
				desc: "Cloudflare 仪表盘",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/Xn4g91oq.webp",
				weight: 10,
			},
			{
				title: "GitHub",
				url: "https://github.com/",
				desc: "代码仓库",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/cdi2pIp9.webp",
				weight: 10,
			},
			{
				title: "HuggingFace",
				url: "https://huggingface.co/",
				desc: "模型仓库",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/W9pdzd4J.svg",
				weight: 10,
			},
			{
				title: "CloudFlare优选域名",
				url: "https://cf.090227.xyz/",
				desc: "优选域名",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/bhPZ1Ho8.webp",
				weight: 10,
			},
			{
				title: "DigitalPlat Domains",
				url: "https://dash.domain.digitalplat.org/signup?ref=EYOOGgj2vM",
				desc: "免费域名",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/Ecmtw8bx.webp",
				weight: 10,
			},
			{
				title: "DNSHE",
				url: "https://www.dnshe.com/",
				desc: "免费域名",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/13xZAfry.webp",
				weight: 10,
			},
			{
				title: "ItDog",
				url: "https://www.itdog.cn/",
				desc: "测速",
				icon: "https://cloudflare-imgbed-dmu.pages.dev/file/icon/kHx1Y7pi.webp",
				weight: 10,
			},
			{
				title: "TinyPNG",
				url: "https://tinypng.com",
				desc: "在线压缩 PNG / JPEG 图片",
				weight: 10,
			},
			{
				title: "Squoosh",
				url: "https://squoosh.app",
				desc: "Google 出品的图片压缩与格式转换",
				weight: 9,
			},
			{
				title: "Carbon",
				url: "https://carbon.now.sh",
				desc: "把代码片段生成漂亮的图片",
				weight: 8,
			},
			{
				title: "Iconify",
				url: "https://icon-sets.iconify.design",
				desc: "海量开源图标集合搜索",
				weight: 10,
			},
			{
				title: "iconfont",
				url: "https://www.iconfont.cn",
				desc: "阿里巴巴矢量图标库",
				weight: 9,
			},
		],
	},
	{
		id: "resources",
		name: "资源",
		icon: "material-symbols:auto-stories-outline-rounded",
		desc: "软件&插件",
		weight: 70,
		items: [
			{
				title: "GFxCamp",
				url: "https://www.gfxcamp.com/",
				desc: "GFxCamp 插件商店",
				weight: 10,
			},
			{
				title: "Autodesk",
				url: "https://www.autodesk.com.cn/",
				desc: "Autodesk 3D 软件",
				weight: 10,
			},
			{
				title: "Lookae",
				url: "https://www.lookae.com/",
				desc: "插件",
				weight: 10,
			},
			{
				title: "熊喵VFX",
				url: "https://xmvfx.com/",
				desc: "插件",
				weight: 10,
			},
		],
	},
	{
		id: "mc",
		name: "MC",
		icon: "material-symbols:auto-stories-outline-rounded",
		desc: "MC相关",
		weight: 70,
		items: [
			{
				title: "LittleSkin",
				url: "https://littleskin.cn/",
				desc: "皮肤",
				weight: 10,
			},
			{
				title: "MC资源站",
				url: "https://www.getmc.cc/",
				desc: "MC资源站",
				weight: 10,
			},
			{
				title: "我的世界中文论坛",
				url: "https://www.xyebbs.com/",
				desc: "我的世界中文论坛",
				weight: 10,
			},
		],
	},
];