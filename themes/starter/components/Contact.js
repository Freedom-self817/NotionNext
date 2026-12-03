import { starterConfig } from '../config'
import CONFIG from '../config'
import { SVGEmail } from './svg/SVGEmail'

/* eslint-disable react/no-unescaped-entities */
export const Contact = () => {
  // 留言表单地址（为空时只显示邮箱卡片）
  const formUrl = starterConfig('STARTER_CONTACT_MSG_EXTERNAL_URL', '', CONFIG)
  const email = 'lyra0817@qq.com'

  return (
    <>
      <section id='contact' className='relative bg-[#f7f8fb] py-20 dark:bg-dark md:py-[120px]'>
        <div className='container px-4'>
          {/* 标题 */}
          <div className='mx-auto mb-14 max-w-2xl text-center'>
            <h2 className='mb-4 text-3xl font-semibold text-dark dark:text-white sm:text-4xl'>
              Get in touch
            </h2>
            <p className='text-base text-body-color dark:text-dark-6'>
              Questions before buying? We usually reply within 24 hours.
            </p >
          </div>

          <div className='-mx-4 flex flex-wrap items-start justify-center'>
            {/* 邮箱卡片 */}
            <div className='w-full px-4 md:w-6/12 lg:w-5/12'>
              <div className='rounded-lg bg-white px-8 py-10 shadow-testimonial dark:bg-dark-2 dark:shadow-none'>
                <div className='mb-6 text-[32px] text-primary'>
                  <SVGEmail />
                </div>
                <h5 className='mb-3 text-lg font-semibold text-dark dark:text-white'>
                  Email us
                </h5>
                <p className='mb-6 text-base text-body-color dark:text-dark-6'>
                  Send your machine code and payment screenshot, we will reply
                  with your license file.
                </p >
                <a
                  href= 'inline-block rounded-md bg-dark px-6 py-3 text-base font-medium text-white duration-300 hover:bg-primary dark:bg-white dark:text-dark'>
                  {email}
                </a >
              </div>
            </div>

            {/* 留言表单（配置了地址才显示） */}
            {formUrl && formUrl !== '' && (
              <div className='mt-8 w-full px-4 md:mt-0 md:w-6/12 lg:w-5/12'>
                <div className='rounded-lg bg-white px-8 py-10 shadow-testimonial dark:bg-dark-2 dark:shadow-none'>
                  <h5 className='mb-6 text-lg font-semibold text-dark dark:text-white'>
                    Send a message
                  </h5>
                  <iframe
                    src={formUrl}
                    width='100%'
                    height='500px'
                    frameBorder='0'
                    title='Contact form'
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
