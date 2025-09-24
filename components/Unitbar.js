'use client'
import Image from "next/image"
import "../styles/navbar.css"
import { Fragment } from 'react'
import { Disclosure, Menu, Transition } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

const navigation = [
  // { name: 'Unit 0', href: '/french-lessons/unit-0', current: false },
  { name: 'A1', href: '/french-lessons/unit-1', current: false },
  { name: 'A2', href: '/french-lessons/unit-2', current: false },
  { name: 'B1', href: '/french-lessons/unit-3', current: false },
  { name: 'B2', href: '/french-lessons/unit-4', current: false },
  { name: 'C1', href: '/french-lessons/unit-5', current: false },
  { name: 'C2', href: '/french-lessons/unit-6', current: false },
  // { name: 'Unit 7', href: '/french-lessons/unit-7', current: false },
  
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Unitbar() {
  return (
    <Disclosure as="nav" className="bg-[white]">
      {({ open }) => (
        <>
          <div className="mx-auto max-w-5xl px-2 mt-2 md:px-6 lg:px-8">
            <div className="relative flex h-16 items-center">
              <div className="absolute inset-y-0 left-0 flex items-center md:hidden">
                {/* Mobile menu button*/}
                {/* <Disclosure.Button className="inline-flex items-center justify-center rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                  <span className="sr-only">Open main menu</span>
                  {open ? (
                    <XMarkIcon className="block h-6 w-6 text-[#939C9F]" aria-hidden="true" />
                  ) : (
                    <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                  )}
                </Disclosure.Button> */}
              </div>
              <div className="flex flex-1 items-center justify-center md:items-stretch">
                
                <div className="hidden md:ml-6 md:block">
                  <div className="flex space-x-4">
                    {navigation.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className={classNames(
                          item.current ? '' : 'nav-links text-[#718096]',
                          'rounded-md px-3 py-2 text-sm font-medium'
                        )}
                        aria-current={item.current ? 'page' : undefined}
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 md:static md:inset-auto md:ml-6 md:pr-0">
            
                
              </div>
            </div>
          </div>

          
        </>
      )}
    </Disclosure>
  )
}

