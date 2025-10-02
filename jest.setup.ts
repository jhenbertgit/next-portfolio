import '@testing-library/jest-dom'
import React from 'react'

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return React.createElement('img', props)
  },
}))

// Mock Next.js Link component
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href }: any) => {
    return React.createElement('a', { href }, children)
  },
}))

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => React.createElement('div', props, children),
    li: ({ children, ...props }: any) => React.createElement('li', props, children),
  },
  useInView: () => true,
  AnimatePresence: ({ children }: any) => children,
}))

// Mock react-type-animation
jest.mock('react-type-animation', () => ({
  TypeAnimation: ({ sequence }: any) => React.createElement('span', null, sequence[0]),
}))
