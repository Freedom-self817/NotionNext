import BLOG from '@/blog.config'
import { starterConfig } from '../config'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { MenuItem } from './MenuItem'

/**
 * 响应式 折叠菜单（靠右显示）
 */
export const MenuList = props => {
  const { customNav, customMenu } = props
  const { locale } = useGlobal()

  const [showMenu, setShowMenu] = useState(false)
  const router = useRouter()

  // 兜底菜单
  const fallback = [
    { icon: 'fas fa-archive', name: locale.NAV.ARCHIVE, href: '/archive' },
    { icon: 'fas fa-search', name: locale.NAV.SEARCH, href: '/search' }
  ]

  // 优先级：自定义菜单 > Notion 页面菜单 > 兜底
  let links = []
  if (starterConfig('CUSTOM_MENU', BLOG.CUSTOM_MENU) && customMenu?.length) {
    links = customMenu
  } else if (customNav?.length) {
    links = customNav
  } else {
    links = fallback
  }

  // 过滤：空项 + 语言切换项（English / 中文 / Language）
  links = links.filter(
    l => l && l.name && !/^(english|中文|语言|language)$/i.test(String(l.name).trim())
  )

  const toggleMenu = () => setShowMenu(!showMenu)

  useEffect(() => {
    setShowMenu(false)
  }, [router])

  if (!links || links.length === 0) return null

  return (
    <div className='flex w-full items-center justify-end'>
      {/* 移动端菜单按钮 */}
      <button
        id='navbarToggler'
        onClick={toggleMenu}
        className={`absolute right-4 top-1/2 block -translate-y-1/2 rounded-lg px-3 py-[6px] ring-primary focus:ring-2 lg:hidden ${
          showMenu ? 'navbarTogglerActive' : ''
        }`}>
        <span className='relative my-[6px] block h-[2px] w-[30px] bg-white duration-200 transition-all'></span>
        <span className='relative my-[6px] block h-[2px] w-[30px] bg-white duration-200 transition-all'></span>
        <span className='relative my-[6px] block h-[2px] w-[30px] bg-white duration-200 transition-all'></span>
      </button>

      <nav
        id='navbarCollapse'
        className={`absolute right-4 top-full w-full max-w-[250px] rounded-lg bg-white py-5 shadow-lg dark:bg-dark-2 lg:static lg:block lg:w-full lg:max-w-full lg:rounded-none lg:bg-transparent lg:px-0 lg:py-0 lg:shadow-none dark:lg:bg-transparent ${
          showMenu ? '' : 'hidden'
        }`}>
        <ul className='flex flex-col items-start gap-2 lg:flex-row lg:items-center lg:justify-end lg:gap-8'>
          {links?.map((link, index) => (
            <MenuItem key={index} link={link} />
          ))}
        </ul>
      </nav>
    </div>
  )
}
