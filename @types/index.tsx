export interface ProductType {
  id: number
  isActive: boolean
  createdAt: string
  updatedAt: string
  category: CategoryType
  name: string
  description: string
  price: string
  image: string
  rating: number
  reviewsCount: number
  isAvailable: boolean
}

export interface CategoryType {
  id: number
  isActive: boolean
  createdAt: string
  updatedAt: string
  name: string
}
