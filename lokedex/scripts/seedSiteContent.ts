/**
 * One-time copy of the site's hardcoded text into Sanity. Never overwrites an existing document.
 * Run from `lokedex/`: npx sanity exec scripts/seedSiteContent.ts --with-user-token
 */
import {createReadStream} from 'node:fs'
import {resolve} from 'node:path'
import {getCliClient} from 'sanity/cli'
import {siteContent} from './siteContent'

const client = getCliClient({apiVersion: '2024-01-01'})

async function run() {
  // A draft counts as existing, so half-finished Studio edits are left alone
  const existing: string[] = await client.fetch('*[_id in $ids]._id', {
    ids: siteContent.flatMap(({_id}) => [_id, `drafts.${_id}`]),
  })
  const missing = siteContent.filter(
    ({_id}) => !existing.includes(_id) && !existing.includes(`drafts.${_id}`),
  )
  if (!missing.length) {
    console.log('Nothing to do: all documents already exist.')
    return
  }

  const transaction = client.transaction()
  for (const doc of missing) {
    if (doc._type === 'profile') {
      const asset = await client.assets.upload(
        'image',
        createReadStream(resolve('../public/headshot.png')),
        {filename: 'headshot.png'},
      )
      transaction.createIfNotExists({
        ...doc,
        headshot: {_type: 'image', asset: {_type: 'reference', _ref: asset._id}},
      })
    } else {
      transaction.createIfNotExists(doc)
    }
  }

  await transaction.commit()
  console.log(`Created: ${missing.map(({_id}) => _id).join(', ')}`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
