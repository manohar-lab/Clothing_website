import express from 'express'
import { smartSearch, visualSearch, getRecommendations, getTrending, getAdminAnalytics } from '../controllers/aiController.js'

const router = express.Router()

router.get('/smart-search', smartSearch)
router.post('/visual-search', visualSearch)
router.get('/recommendations/:productId', getRecommendations)
router.get('/trending', getTrending)
router.get('/admin-analytics', getAdminAnalytics)

export default router
