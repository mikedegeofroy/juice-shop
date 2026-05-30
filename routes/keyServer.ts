/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import path from 'node:path'
import { type Request, type Response, type NextFunction } from 'express'

export function serveKeyFiles () {
  return ({ params }: Request, res: Response, next: NextFunction) => {
    const file = params.file

    if (file.includes('/')) {
      res.status(403)
      next(new Error('File names cannot contain forward slashes!'))
      return
    }

    const basePath = path.resolve('encryptionkeys/')
    const filePath = path.resolve(basePath, file)
    if (filePath !== basePath && !filePath.startsWith(basePath + path.sep)) {
      res.status(403)
      next(new Error('Invalid file path!'))
      return
    }

    res.sendFile(filePath)
  }
}
