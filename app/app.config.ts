import type { NavConfig } from '~/types'

export default defineAppConfig({
  
  nav: {
    items: [
      {
        title: 'Home', 
        path: '/',
        icon: 'mdi-home',
        subItems: [
          {
            title: 'Sub Item 1',
            path: '/sub-item-1',
          },
          {
            title: 'Sub Item 2',
            path: '/sub-item-2',

          }
        ]
      },
      {
        title: 'About',
        path: '/about',
        icon: 'mdi-information',
      },
    ],
    sticky: true,
    control: true,
  } as NavConfig,
})

