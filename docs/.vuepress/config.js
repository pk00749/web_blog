import { defaultTheme, defineUserConfig } from 'vuepress'

import { tsArr } from './my.js'

// 配置参考：https://v2.vuepress.vuejs.org/zh/reference/config.html

export default {
    base: '/',
    head: [
        ['link', { rel: 'icon', href: '/favicon.ico' }],
    ],
    logo: '/images/logo.png',
    lang: 'en',
    title: '程序设计网',
    description: 'Geek Blog,程序设计,科技博客,科技新闻,IT前沿',
    theme: defaultTheme({
        // 默认主题配置参考：https://v2.vuepress.vuejs.org/zh/reference/default-theme/config.html
        home: '/',
        logo: '/images/logo.png',
        navbar: [
            {
                text: '首页',
                link: '/',
            },
            {
                text: '程序设计',
                link: '/products',
            },
            {
                text: '教程',
                children: [
                    {
                        text: '程序开发文档',
                        link: '/tutorial/dog/readme.md',
                    },
                    {
                        text: 'TypeScript入门教程',
                        link: '/tutorial/typescript/readme.md',
                    },
                ],
            },
            {
                text: '关于',
                link: '/about',
            },
        ],
        repo: 'https://github.com/geeeeeeeek',
        sidebar: {
            '/tutorial/typescript/': tsArr,
        },
        editLink: false,
        lastUpdated: true,
        lastUpdatedText: '上次更新',
        plugins: [
        ],
    }),

    shouldPreload: false,
    shouldPrefetch: false
}
