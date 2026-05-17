import { Component } from '@angular/core';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent {
  courses = [
    {
      id: 101,
      name: 'JavaScript for Beginners',
      author: 'John Heikela',
      duration: 48,
      type: 'Free',
      price: 0.0,
      ratings: 3.5,
      image: 'assets/courses/course-image-1.jpeg',
      description: 'Learn JavaScript fundamentals from scratch.'
    },
    {
      id: 102,
      name: 'Angular for Beginners',
      author: 'Mark Vought',
      duration: 28,
      type: 'Premium',
      price: 129.0,
      ratings: 4.5,
      image: 'assets/courses/course-image-2.jpeg',
      description: 'Understand Angular basics and build web apps.'
    },
    {
      id: 103,
      name: 'React for Beginners',
      author: 'Steve Smith',
      duration: 18.5,
      type: 'Free',
      price: 0.0,
      ratings: 4.0,
      image: 'assets/courses/course-image-3.jpeg',
      description: 'Learn React components, props, and hooks.'
    },
    {
      id: 104,
      name: 'Advanced Angular Course',
      author: 'Steve Smith',
      duration: 19.5,
      type: 'Premium',
      price: 145.5,
      ratings: 4.8,
      image: 'assets/courses/course-image-4.jpeg',
      description: 'Master advanced Angular concepts and architecture.'
    },
    {
      id: 105,
      name: 'Advanced JavaScript',
      author: 'John Heikela',
      duration: 60,
      type: 'Premium',
      price: 150.0,
      ratings: 4.5,
      image: 'assets/courses/course-image-5.jpeg',
      description: 'Deep dive into modern JavaScript ES6+ features.'
    },
    {
      id: 106,
      name: 'Angular with .NET Core',
      author: 'Mark Vought',
      duration: 68,
      type: 'Premium',
      price: 129.0,
      ratings: 4.5,
      image: 'assets/courses/course-image-6.jpeg',
      description: 'Build full-stack apps using Angular and .NET Core.'
    },
    {
      id: 107,
      name: 'Python for Beginners',
      author: 'Alice Johnson',
      duration: 35,
      type: 'Free',
      price: 0.0,
      ratings: 4.2,
      image: 'assets/courses/course-image-7.jpeg',
      description: 'Start programming with Python basics.'
    },
    {
      id: 108,
      name: 'Node.js Complete Guide',
      author: 'David Miller',
      duration: 42,
      type: 'Premium',
      price: 99.99,
      ratings: 4.7,
      image: 'assets/courses/course-image-8.jpeg',
      description: 'Create backend APIs using Node.js and Express.'
    },
    {
      id: 109,
      name: 'UI/UX Design Essentials',
      author: 'Sophia Lee',
      duration: 24,
      type: 'Free',
      price: 0.0,
      ratings: 4.1,
      image: 'assets/courses/course-image-9.jpeg',
      description: 'Learn UI/UX design principles and tools.'
    },
    {
      id: 110,
      name: 'MongoDB Masterclass',
      author: 'Chris Evans',
      duration: 30,
      type: 'Premium',
      price: 119.99,
      ratings: 4.6,
      image: 'assets/courses/course-image-10.jpeg',
      description: 'Master MongoDB database design and queries.'
    }
  ];
}
