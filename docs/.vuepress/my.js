

const tsArr = [
    {
        text: 'TypeScript入门教程',
        link: '/tutorial/typescript/readme.md'
    },
    {
        text: '简介',
        link: '/tutorial/typescript/introduction/readme.md',
        children: [
            '/tutorial/typescript/introduction/what-is-typescript.md',
            '/tutorial/typescript/introduction/get-typescript.md',
            '/tutorial/typescript/introduction/hello-typescript.md',
        ],
    },
    {
        text: '基础',
        link: '/tutorial/typescript/basics/README.md',
        children: [
            '/tutorial/typescript/basics/primitive-data-types.md',
            '/tutorial/typescript/basics/any.md',
            '/tutorial/typescript/basics/type-inference.md',
            '/tutorial/typescript/basics/union-types.md',
            '/tutorial/typescript/basics/type-of-object-interfaces.md',
            '/tutorial/typescript/basics/type-of-array.md',
            '/tutorial/typescript/basics/type-of-function.md',
            '/tutorial/typescript/basics/type-assertion.md',
            '/tutorial/typescript/basics/declaration-files.md',
            '/tutorial/typescript/basics/built-in-objects.md',
        ],
    },
    {
        text: '进阶',
        link: '/tutorial/typescript/advanced/README.md',
        children: [
            '/tutorial/typescript/advanced/type-aliases.md',
            '/tutorial/typescript/advanced/string-literal-types.md',
            '/tutorial/typescript/advanced/tuple.md',
            '/tutorial/typescript/advanced/enum.md',
            '/tutorial/typescript/advanced/class.md',
            '/tutorial/typescript/advanced/class-and-interfaces.md',
            '/tutorial/typescript/advanced/generics.md',
            '/tutorial/typescript/advanced/declaration-merging.md',
            '/tutorial/typescript/advanced/further-reading.md',
        ],
    },
    {
        text: '工程',
        link: '/tutorial/typescript/engineering/README.md',
        children: [
            '/tutorial/typescript/engineering/lint.md', 
            '/tutorial/typescript/engineering/compiler-options.md'
        ],
    },
    {
        text: '感谢',
        link: '/tutorial/typescript/thanks/README.md'
    }
]

export {tsArr}