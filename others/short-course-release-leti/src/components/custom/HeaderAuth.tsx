// 'use client'

// import { authContext } from '@/src/utils/AuthProvider'
// import {
//   AvatarText,
//   ButtonIcon,
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuShortcut,
//   DropdownMenuSubContent,
//   DropdownMenuSubTrigger,
//   Logo,
// } from '@components/custom'
// import {
//   DropdownMenuGroup,
//   DropdownMenuPortal,
//   DropdownMenuSub,
//   DropdownMenuTrigger,
// } from '@radix-ui/react-dropdown-menu'
// import { Notification } from 'iconsax-react'
// import {
//   ChevronDown,
//   Cloud,
//   CreditCard,
//   Github,
//   Keyboard,
//   LifeBuoy,
//   LogOut,
//   Mail,
//   MessageSquare,
//   Plus,
//   PlusCircle,
//   Settings,
//   User,
//   UserPlus,
//   Users,
// } from 'lucide-react'
// import Link from 'next/link'
// import { useContext } from 'react'

// import { InputField } from '../form-inputs'
// import HeaderNavMenu from './HeaderNavMenu'
// import ThemeToggler from './ThemeToggler'

// const HeaderAuth = () => {
//   const { userInfo, signal } = useContext(authContext)

//   return (
//     <header className='header-shadow fixed top-0 z-20 flex w-full flex-col justify-center bg-[var(--background-surface-1)]'>
//       <div className='flex h-[var(--size-64)] items-center justify-between gap-8 px-8'>
//         <div className='flex flex-1 items-center gap-7'>
//           <Logo />
//           <div className='flex flex-1 items-center gap-3'>
//             <HeaderNavMenu />

//             {/*<Button
//               variant='outline-neutral'
//               size='lg'
//               onClick={() => setActive(!active)}
//               className={cn(relative', active && buttonVariants({ variant: 'outline-accent', size: 'lg' }))}
//             >
//               Courses
//             </Button>*/}
//             <InputField
//               onChange={(e) => console.log(e)}
//               placeholder='What do you want to learn?'
//               type='text'
//             />
//           </div>
//         </div>
//         <div className='flex flex-1 items-center justify-end gap-8'>
//           <div className='flex items-center gap-8'>
//             <Link
//               href='/ru'
//               className='base-headline text-[var(--foreground-muted)]'
//             >
//               Main page
//             </Link>
//             <Link
//               href='/ru/single-course'
//               className='base-headline text-[var(--foreground-muted)]'
//             >
//               Single Course
//             </Link>
//             <Link
//               href='/ru/student/dashboard'
//               className='base-headline text-[var(--foreground-muted)]'
//             >
//               Student Dashboard
//             </Link>
//             <Link
//               href='/ru/test'
//               className='base-headline text-[var(--foreground-muted)]'
//             >
//               Test Page
//             </Link>
//             <Link
//               href='/ru/catalog'
//               className='base-headline text-[var(--foreground-muted)]'
//             >
//               Catalog
//             </Link>
//           </div>
//           <div className='h-6 w-0.5 bg-[var(--border-muted)]'></div>
//           <div className='flex items-center gap-3'>
//             {/*<ButtonIcon
//               icon={Heart}
//               iconVariant='Bold'
//               size='md'
//               variant='ghost-neutral'
//               className='text-[var(--foreground-disabled)]'
//             />*/}
//             <ButtonIcon
//               icon={Notification}
//               iconVariant='Bold'
//               size='md'
//               variant='ghost-neutral'
//               className='text-[var(--foreground-disabled)]'
//             />
//             <div className='flex h-[var(--size-36)] w-[var(--size-36)] items-center justify-center'>
//               <ThemeToggler />
//             </div>
//           </div>
//           <div className='h-6 w-0.5 bg-[var(--border-muted)]'></div>

//           <DropdownMenu modal>
//             <DropdownMenuTrigger>
//               <div className='data-[state=open]:bg-black px-2 py-1'>
//                 <AvatarText
//                   direction='vertical'
//                   size='md'
//                   avatarProps={{ size: 'lg' }}
//                   name={`${userInfo?.lastname || ''} ${
//                     userInfo?.firstname || ''
//                   }`}
//                   badgeProps={{
//                     size: 'xs',
//                     variant: 'primary-info',
//                     content: Array.isArray(userInfo?.roles)
//                       ? userInfo?.roles[0]
//                       : '',
//                   }}
//                   iconProps={{ icon: ChevronDown, size: 20 }}
//                 />
//               </div>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent className='w-56'>
//               <DropdownMenuLabel>My Account</DropdownMenuLabel>
//               <DropdownMenuSeparator />
//               <DropdownMenuGroup>
//                 <DropdownMenuItem>
//                   <User className='mr-2 h-4 w-4' />
//                   <span>Profile</span>
//                   <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
//                 </DropdownMenuItem>
//                 <DropdownMenuItem>
//                   <CreditCard className='mr-2 h-4 w-4' />
//                   <span>Billing</span>
//                   <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
//                 </DropdownMenuItem>
//                 <DropdownMenuItem>
//                   <Settings className='mr-2 h-4 w-4' />
//                   <span>Settings</span>
//                   <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
//                 </DropdownMenuItem>
//                 <DropdownMenuItem>
//                   <Keyboard className='mr-2 h-4 w-4' />
//                   <span>Keyboard shortcuts</span>
//                   <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
//                 </DropdownMenuItem>
//               </DropdownMenuGroup>
//               <DropdownMenuSeparator />
//               <DropdownMenuGroup>
//                 <DropdownMenuItem>
//                   <Users className='mr-2 h-4 w-4' />
//                   <span>Team</span>
//                 </DropdownMenuItem>
//                 <DropdownMenuSub>
//                   <DropdownMenuSubTrigger>
//                     <UserPlus className='mr-2 h-4 w-4' />
//                     <span>Invite users</span>
//                   </DropdownMenuSubTrigger>
//                   <DropdownMenuPortal>
//                     <DropdownMenuSubContent>
//                       <DropdownMenuItem>
//                         <Mail className='mr-2 h-4 w-4' />
//                         <span>Email</span>
//                       </DropdownMenuItem>
//                       <DropdownMenuItem>
//                         <MessageSquare className='mr-2 h-4 w-4' />
//                         <span>Message</span>
//                       </DropdownMenuItem>
//                       <DropdownMenuSeparator />
//                       <DropdownMenuItem>
//                         <PlusCircle className='mr-2 h-4 w-4' />
//                         <span>More...</span>
//                       </DropdownMenuItem>
//                     </DropdownMenuSubContent>
//                   </DropdownMenuPortal>
//                 </DropdownMenuSub>
//                 <DropdownMenuItem>
//                   <Plus className='mr-2 h-4 w-4' />
//                   <span>New Team</span>
//                   <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
//                 </DropdownMenuItem>
//               </DropdownMenuGroup>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem>
//                 <Github className='mr-2 h-4 w-4' />
//                 <span>GitHub</span>
//               </DropdownMenuItem>
//               <DropdownMenuItem>
//                 <LifeBuoy className='mr-2 h-4 w-4' />
//                 <span>Support</span>
//               </DropdownMenuItem>
//               <DropdownMenuItem disabled>
//                 <Cloud className='mr-2 h-4 w-4' />
//                 <span>API</span>
//               </DropdownMenuItem>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem asChild>
//                 <Link href='http://localhost:8100/logout'>
//                   <LogOut className='mr-2 h-4 w-4' />
//                   <span>Log out</span>
//                   <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
//                 </Link>
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>

//           {/*<DropdownMenu>
//             <DropdownMenuTrigger>
//               <AvatarText
//                 direction='vertical'
//                 size='md'
//                 avatarProps={{ size: 'lg' }}
//                 badgeProps={{ size: 'xs', variant: 'primary-info' }}
//                 iconProps={{ icon: ChevronDown, size: 20 }}
//               />
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align='end'>
//               <DropdownMenuItem>
//                 <Link className='d-block h-full w-full' href={'#!'}>
//                   Courses
//                 </Link>
//               </DropdownMenuItem>
//               <DropdownMenuItem>
//                 <Link className='d-block h-full w-full' href={'#!'}>
//                   Certificates
//                 </Link>
//               </DropdownMenuItem>
//               <DropdownMenuItem>
//                 <Link className='d-block h-full w-full' href={'#!'}>
//                   Favorites
//                 </Link>
//               </DropdownMenuItem>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem>
//                 <Link className='d-block h-full w-full' href={'#!'}>
//                   Profile settings
//                 </Link>
//               </DropdownMenuItem>
//               <DropdownMenuItem>
//                 <Link className='d-block h-full w-full' href={'#!'}>
//                   Theme
//                 </Link>
//               </DropdownMenuItem>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem>
//                 <Link className='d-block h-full w-full' href={'#!'}>
//                   Sign out
//                 </Link>
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>*/}
//         </div>
//       </div>
//       {/*<HeaderBottomMenu />*/}
//     </header>
//   )
// }

// export { HeaderAuth }
