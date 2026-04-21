import { users } from '../../data/mockData.js'
import { v4 as uuidv4 } from 'uuid'

let userList = JSON.parse(JSON.stringify(users))

export const login = (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' })
  }

  const user = userList.find(u => u.email === email && u.password === password)

  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' })
  }

  const { password: _, ...userWithoutPassword } = user
  res.json({
    success: true,
    message: 'Login successful',
    user: userWithoutPassword,
    token: uuidv4()
  })
}

export const register = (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'All fields are required' })
  }

  if (userList.find(u => u.email === email)) {
    return res.status(409).json({ success: false, message: 'Email already exists' })
  }

  const newUser = {
    id: uuidv4(),
    name,
    email,
    password,
    addresses: []
  }

  userList.push(newUser)

  const { password: _, ...userWithoutPassword } = newUser
  res.status(201).json({
    success: true,
    message: 'Registration successful',
    user: userWithoutPassword,
    token: uuidv4()
  })
}

export const getUser = (req, res) => {
  const { id } = req.params
  const user = userList.find(u => u.id === id)

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' })
  }

  const { password: _, ...userWithoutPassword } = user
  res.json({ success: true, data: userWithoutPassword })
}
