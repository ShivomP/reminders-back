import { supabaseAdmin } from "../services/supabaseService.js";
import express from 'express'

const router = express.Router()

router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabaseAdmin
            .from('Tasks')
            .select('id, task')
            .order('created_at', { ascending: true })
        
        if (error) {
            throw error
        }

        return res.status(200).json(data)
    } catch (e) {
        console.error(e)
        return res.status(500).json({ error: "Failed to fetch tasks" })
    }
})

export default router