import { Router } from 'express'
import mongoose from 'mongoose'
import { Activity, Leaderboard, Team, User, Workout } from './models.js'

const router = Router()

const resources = [
  ['users', User],
  ['teams', Team],
  ['activities', Activity],
  ['leaderboard', Leaderboard],
  ['workouts', Workout],
] as const

for (const [path, model] of resources) {
  router.get(`/${path}`, async (_request, response, next) => {
    try {
      response.json(await model.find().lean())
    } catch (error) {
      next(error)
    }
  })

  router.post(`/${path}`, async (request, response, next) => {
    try {
      const document = await model.create(request.body)
      response.status(201).json(document)
    } catch (error) {
      next(error)
    }
  })

  router.get(`/${path}/:id`, async (request, response, next) => {
    try {
      if (!mongoose.isValidObjectId(request.params.id)) {
        response.status(400).json({ error: 'Invalid resource id' })
        return
      }

      const document = await model.findById(request.params.id).lean()
      if (!document) {
        response.status(404).json({ error: 'Resource not found' })
        return
      }
      response.json(document)
    } catch (error) {
      next(error)
    }
  })
}

router.use((error: unknown, _request: unknown, response: { status: (code: number) => { json: (body: unknown) => void } }, _next: unknown) => {
  if (error instanceof mongoose.Error.ValidationError) {
    response.status(400).json({ error: error.message })
    return
  }
  response.status(500).json({ error: 'Internal server error' })
})

export default router