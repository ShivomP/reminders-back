import { supabaseAdmin } from "../services/supabaseService.js";
import express from 'express'

const router = express.Router()

router.delete('/:id', async (req, res) => {
    const id = req.params.id?.trim()
    if (!id) {
        return res.status(400).json({ error: 'Invalid task id' })
    }

    try {
        const { data, error } = await supabaseAdmin
            .from('Tasks')
            .delete()
            .eq('id', id)

        if (error) {
            throw error
        }

        if (!data) {
            return res.status(404).json({ error: 'Task not found' })
        }

        return res.status(200).json(data)
    } catch (e) {
        console.error(e)
        return res.status(500).json({ error: "Failed to delete task" })
    }
})

export default router