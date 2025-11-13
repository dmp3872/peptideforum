import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create popular peptides
  const peptides = [
    {
      name: 'BPC-157',
      description: 'Body Protection Compound-157 is a synthetic peptide derived from a protective protein found in the stomach.',
      benefits: [
        'Accelerates wound healing',
        'Reduces inflammation',
        'Protects and heals gut',
        'Improves joint health',
        'Promotes tissue repair'
      ],
      sideEffects: [
        'Mild headache',
        'Dizziness',
        'Nausea (rare)'
      ],
      dosageMin: 200,
      dosageMax: 500,
      dosageUnit: 'mcg',
      halfLife: '4-6 hours',
      research: 'Multiple studies show healing properties for tendons, ligaments, and muscle tissue'
    },
    {
      name: 'TB-500',
      description: 'Thymosin Beta-4 is a naturally occurring peptide present in virtually all human and animal cells.',
      benefits: [
        'Promotes healing',
        'Reduces inflammation',
        'Increases flexibility',
        'Enhances endurance',
        'Promotes hair growth'
      ],
      sideEffects: [
        'Headache',
        'Drowsiness',
        'Injection site irritation'
      ],
      dosageMin: 2,
      dosageMax: 5,
      dosageUnit: 'mg',
      halfLife: '10 days',
      research: 'Research indicates significant wound healing and anti-inflammatory properties'
    },
    {
      name: 'Ipamorelin',
      description: 'A selective growth hormone secretagogue and ghrelin receptor agonist.',
      benefits: [
        'Increases growth hormone',
        'Improves sleep quality',
        'Enhances muscle mass',
        'Promotes fat loss',
        'Anti-aging properties'
      ],
      sideEffects: [
        'Water retention',
        'Increased appetite',
        'Numbness or tingling'
      ],
      dosageMin: 200,
      dosageMax: 300,
      dosageUnit: 'mcg',
      halfLife: '2 hours',
      research: 'Studies show effective GH release without affecting cortisol or prolactin'
    },
    {
      name: 'CJC-1295',
      description: 'A synthetic analog of growth hormone-releasing hormone (GHRH) that increases growth hormone and IGF-1 levels.',
      benefits: [
        'Increases growth hormone',
        'Improves muscle growth',
        'Enhances fat loss',
        'Better sleep',
        'Improved recovery'
      ],
      sideEffects: [
        'Injection site reactions',
        'Headache',
        'Flushing',
        'Dizziness'
      ],
      dosageMin: 100,
      dosageMax: 200,
      dosageUnit: 'mcg',
      halfLife: '6-8 days',
      research: 'Clinical trials demonstrate sustained GH elevation'
    },
    {
      name: 'Melanotan II',
      description: 'A synthetic analog of the peptide hormone α-melanocyte-stimulating hormone (α-MSH).',
      benefits: [
        'Increases skin pigmentation',
        'Reduces appetite',
        'Increases libido',
        'May protect against UV damage'
      ],
      sideEffects: [
        'Nausea',
        'Facial flushing',
        'Spontaneous erections',
        'Darkening of moles'
      ],
      dosageMin: 250,
      dosageMax: 1000,
      dosageUnit: 'mcg',
      halfLife: '33 minutes',
      research: 'Studies show effective tanning and appetite suppression effects'
    },
    {
      name: 'Sermorelin',
      description: 'A growth hormone-releasing hormone (GHRH) analog used to stimulate the pituitary gland.',
      benefits: [
        'Increases natural GH production',
        'Improves body composition',
        'Enhances immune function',
        'Better sleep quality',
        'Increased energy'
      ],
      sideEffects: [
        'Pain at injection site',
        'Redness or swelling',
        'Difficulty swallowing',
        'Dizziness'
      ],
      dosageMin: 100,
      dosageMax: 500,
      dosageUnit: 'mcg',
      halfLife: '10-20 minutes',
      research: 'FDA-approved for diagnostic purposes; research shows GH stimulation'
    },
    {
      name: 'PT-141 (Bremelanotide)',
      description: 'A melanocortin receptor agonist developed for treatment of sexual dysfunction.',
      benefits: [
        'Increases sexual desire',
        'Improves arousal',
        'Enhances pleasure',
        'Works for both men and women'
      ],
      sideEffects: [
        'Nausea',
        'Flushing',
        'Headache',
        'Increased blood pressure'
      ],
      dosageMin: 500,
      dosageMax: 2000,
      dosageUnit: 'mcg',
      halfLife: '2-3 hours',
      research: 'FDA-approved for hypoactive sexual desire disorder in women'
    },
    {
      name: 'GHK-Cu',
      description: 'A copper peptide with regenerative and protective actions.',
      benefits: [
        'Promotes collagen production',
        'Wound healing',
        'Anti-aging effects',
        'Hair growth',
        'Skin rejuvenation'
      ],
      sideEffects: [
        'Mild skin irritation',
        'Temporary redness',
        'Rare allergic reactions'
      ],
      dosageMin: 1,
      dosageMax: 3,
      dosageUnit: 'mg',
      halfLife: 'Unknown',
      research: 'Extensive research on tissue remodeling and anti-aging properties'
    }
  ]

  for (const peptide of peptides) {
    await prisma.peptide.upsert({
      where: { name: peptide.name },
      update: {},
      create: peptide,
    })
    console.log(`✅ Created peptide: ${peptide.name}`)
  }

  console.log('✨ Seeding complete!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
