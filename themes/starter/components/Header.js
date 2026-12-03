import throttle from 'lodash.throttle'
import { useRouter } from 'next/router'
import { useCallback, useEffect } from 'react'
import { Logo } from './Logo'
import { MenuList } from './MenuList'

/**
 * 顶部导航栏
 */
export const Header = props => {
  const router = useRouter()

  useEffect(() => {
    window.addEventListener('scroll', navBarScollListener, { passive: true })
    return () => {
      window.removeEventListener('scroll', navBarScollListener)
    }
  }, [])

  // 滚动监听
  const throttleMs = 200
  const navBarScollListener = useCallback(
    throttle(() => {
      const ud_header = document.querySelector('.ud-header')
      const scrollY = window.scrollY
      if (scrollY > 0) {
        ud_header?.classList?.add('sticky')
      } else {
        ud_header?.classList?.remove('sticky')
      }
    }, throttleMs)
  )

  return (
    <>
      {/* <!-- ====== Navbar Section Start --> */}
      <div className='ud-header absolute left-0 top-0 z-40 flex w-full items-center bg-transparent'>
        <div className='container'>
          <div className='relative -mx-4 flex items-center justify-between'>
            {/* Logo */}
            <Logo {...props} />

            {/* 菜单：贴右显示 */}
            <div className='ml-auto flex items-center justify-end gap-4 pr-4'>
              <MenuList {...props} />
            </div>
          </div>
        </div>
      </div>
      {/* <!-- ====== Navbar Section End --> */}
    </>
  )
}
