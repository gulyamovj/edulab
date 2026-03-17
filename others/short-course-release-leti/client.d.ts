/// <reference types="vite-plugin-svgr/client" />

declare type Svg = React.FunctionComponent<
  React.ComponentProps<'svg'> & { title?: string }
>
