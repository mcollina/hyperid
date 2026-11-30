declare function hyperid(opts?: boolean | hyperid.Options): hyperid.Instance

declare namespace hyperid {
  const decode: hyperid.decode

  interface Options {
    urlSafe?: boolean
    fixedLength?: boolean
    startFrom?: number
    maxInt?: number
    format?: 'base64' | 'dash'
  }

  interface Instance {
    (): string
    decode: hyperid.decode
    uuid: string
  }

  type decode = (id: string, opts?: hyperid.Options) => hyperid.IdObject

  interface IdObject {
    uuid: string
    count: number
  }
}

export = hyperid
