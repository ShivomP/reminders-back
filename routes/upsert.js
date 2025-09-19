import { supabaseAdmin } from "../services/supabaseService.js";
import express from 'express'

const router = express.Router()

router.put('/', async (req, res) => {
    const { id, task } = req.body ?? {}

    if (!task) {
        console.error("no data to insert")
        return res.status(400).json({ error: "no data passed to insert" })
    }
    try {
        const { data, error } = await supabaseAdmin
            .from('Tasks')
            .upsert({ id: id, task: task}, { onConflict: "id" })
            .select("id, task, created_at")
            .single()
        
        if (error) {
            throw error
        }

        return res.status(200).json(data)
    } catch (e) {
        console.error(e)
        return res.status(500).json({ error: "Failed to insert/update tasks" })
    }
})

export default router