import multer from 'multer'
import { CloudinaryStorage } from 'multer-storage-cloudinary'

import cloudinary from '../../config/cloudinary'

function upload(folderName) {
  const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: (req, file) => {
      const folderPath = `${folderName.trim()}`
      const publicId = `${file.fieldname}-${Date.now()}`

      return {
        folder: folderPath,
        public_id: publicId,
        allowed_formats: ['jpg', 'jpeg', 'png'],
      }
    },
  })

  return multer({
    storage: storage,
    limits: {
      fileSize: 5 * 1024 * 1024, //5mb
    },
  })
}

export default upload
