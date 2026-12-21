import { render } from '@testing-library/react'
import { AgentList } from './AgentList'

describe('debug', () => {
  it('check container', () => {
    const { container } = render(<AgentList pageSize={5} initialPage={1} />)
    console.log('container innerHTML:', container.innerHTML.substring(0, 1000))
    const inputs = container.querySelectorAll('input')
    console.log('number of inputs:', inputs.length)
    inputs.forEach((inp, i) => {
      console.log(`input ${i}: placeholder="${inp.placeholder}", type="${inp.type}"`)
    })
  })
})
