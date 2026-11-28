import heroWoods from '../assets/hero-woods.svg'
import heroSkate from '../assets/hero-skate.svg'
import profileDesk from '../assets/profile-desk.svg'

export const PROFILE_INFO = {
  name: 'My Name',
  image: profileDesk,
  bio: 'Just me, myself and I, exploring the universe of unknownment. I have a heart of love and an interest in lorem ipsum and mauris neque quam blog. I want to share my world with you.',
}

export const BLOG_POSTS = [
  {
    id: 1,
    title: 'TITLE HEADING',
    subtitle: 'Title description, April 7, 2024',
    image: heroWoods,
    imageAlt: 'Forest canopy and moss-covered branches',
    excerpt:
      'Mauris neque quam, fermentum ut nisl vitae, convallis maximus nisl. Sed mattis nunc id lorem euismod placerat. Vivamus porttitor magna enim, ac accumsan tortor cursus at. Phasellus sed ultricies mi non congue ullam corper. Praesent tincidunt sed tellus ut rutrum.',
    fullContent:
      'Sed vitae justo condimentum, porta lectus vitae, ultricies congue gravida diam non fringilla. Praesent tincidunt sed tellus ut rutrum. Sed vitae justo condimentum, porta lectus vitae, ultricies congue gravida diam non fringilla.',
    commentsCount: 0,
    tags: ['Travel', 'NORWAY', 'Ideas'],
  },
  {
    id: 2,
    title: 'BLOG ENTRY',
    subtitle: 'Title description, April 2, 2024',
    image: heroSkate,
    imageAlt: 'Urban street skater with light blue skateboard',
    excerpt:
      'Mauris neque quam, fermentum ut nisl vitae, convallis maximus nisl. Sed mattis nunc id lorem euismod placerat. Vivamus porttitor magna enim, ac accumsan tortor cursus at. Phasellus sed ultricies mi non congue ullam corper.',
    fullContent:
      'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    commentsCount: 2,
    tags: ['New York', 'Sports', 'News'],
  },
]

export const POPULAR_POSTS = [
  { id: 'p1', title: 'Lorem', subtitle: 'Sed mattis nunc', color: '#475569' },
  { id: 'p2', title: 'Ipsum', subtitle: 'Praes tinci sed', color: '#0f766e' },
  { id: 'p3', title: 'Dorum', subtitle: 'Ultricies congue', color: '#1e3a8a' },
  { id: 'p4', title: 'Mingsum', subtitle: 'Lorem ipsum dipsum', color: '#334155' },
]

export const TAGS = [
  'Travel',
  'New York',
  'London',
  'IKEA',
  'NORWAY',
  'DIY',
  'Ideas',
  'Baby',
  'Family',
  'News',
  'Clothing',
  'Shopping',
  'Sports',
  'Games',
]
