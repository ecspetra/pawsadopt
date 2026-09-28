import fs from 'node:fs'
import path from 'node:path'
import multer from 'multer'
import { getUserTmpDir } from '../utils/uploads.ts'

// Files land in the user's tmp folder; POST /animals moves them to uploads/animals
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // requireAuth runs before upload, so req.user is set
        const dir = getUserTmpDir(req.user!.id)
        fs.mkdirSync(dir, { recursive: true })
        cb(null, dir)
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`
        cb(null, uniqueName)
    },
})

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true)
        } else {
            cb(new Error('Only image files are allowed'))
        }
    },
})

export default upload
