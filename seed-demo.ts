import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const demoProjects = [
  {
    slug: 'gta-sa-android-mods',
    title: 'GTA SA Android Mod Pack',
    subtitle: 'Kumpulan mod kendaraan dan grafis untuk GTA San Andreas Android',
    description:
      'Mod pack lengkap berisi 50+ kendaraan custom, HD texture pack, dan shader improvement untuk GTA San Andreas versi Android. Sudah di-test di berbagai device mulai dari RAM 2GB sampai flagship.',
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200',
    gallery: [],
    techStack: ['CLEO', 'Android', 'OpenGL'],
    category: 'Game Mod',
    status: 'published',
    featured: true,
    order: 1
  },
  {
    slug: 'minecraft-shader-pack',
    title: 'Minecraft Shader Ultra',
    subtitle: 'Shader pack ringan dengan hasil sinematik',
    description:
      'Shader pack yang dioptimasi untuk device mid-range. Fokus ke pencahayaan realistis tanpa bikin FPS drop. Support Minecraft Java Edition 1.20+.',
    coverImage: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=1200',
    gallery: [],
    techStack: ['GLSL', 'Java'],
    category: 'Shader',
    status: 'published',
    featured: true,
    order: 2
  },
  {
    slug: 'android-launcher-theme',
    title: 'Minimalist Launcher Theme',
    subtitle: 'Tema launcher Android dengan icon custom',
    description:
      'Tema launcher minimalis dengan 200+ icon custom, widget set, dan wallpaper pack. Kompatibel dengan Nova Launcher, Lawnchair, dan Niagara.',
    coverImage: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=1200',
    gallery: [],
    techStack: ['Android', 'XML', 'Kotlin'],
    category: 'UI Theme',
    status: 'published',
    featured: false,
    order: 3
  }
]

const demoSkills = [
  { name: 'Android Modding', category: 'Modding', level: 95, order: 1 },
  { name: 'CLEO Scripting', category: 'Modding', level: 88, order: 2 },
  { name: 'C# / Unity', category: 'Programming', level: 82, order: 3 },
  { name: 'Kotlin / Android SDK', category: 'Programming', level: 85, order: 4 },
  { name: 'GLSL Shader', category: 'Graphics', level: 75, order: 5 },
  { name: 'Blender 3D', category: 'Graphics', level: 70, order: 6 },
  { name: 'HTML / CSS / JS', category: 'Web', level: 78, order: 7 },
  { name: 'Next.js / React', category: 'Web', level: 72, order: 8 }
]

async function main() {
  for (const project of demoProjects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project
    })
  }
  const existingSkills = await prisma.skill.count()
  if (existingSkills === 0) {
    await prisma.skill.createMany({ data: demoSkills })
  }
  console.log('Demo data seeded:', demoProjects.length, 'projects,', demoSkills.length, 'skills')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
