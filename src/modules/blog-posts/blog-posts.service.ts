import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BlogPost } from './entities/blog-post.entity';
import { CreateBlogPostDto, UpdateBlogPostDto } from './blog-posts.dto';

@Injectable()
export class BlogPostsService {
  constructor(
    @InjectRepository(BlogPost)
    private readonly blogRepository: Repository<BlogPost>,
  ) {}

  async create(createDto: CreateBlogPostDto): Promise<BlogPost> {
    const post = this.blogRepository.create({
      ...createDto,
      is_published: createDto.is_published ?? false,
    });
    return this.blogRepository.save(post);
  }

  async findAll(publishedOnly = true): Promise<BlogPost[]> {
    const query = this.blogRepository.createQueryBuilder('post');
    if (publishedOnly) {
      query.where('post.is_published = :published', { published: true });
    }
    query.orderBy('post.created_at', 'DESC');
    return query.getMany();
  }

  async findOne(id: string): Promise<BlogPost> {
    const post = await this.blogRepository.findOne({ where: { id } });
    if (!post) {
      throw new NotFoundException(`Blog post with ID ${id} not found`);
    }
    return post;
  }

  async findBySlug(slug: string): Promise<BlogPost> {
    const post = await this.blogRepository.findOne({ where: { slug, is_published: true } });
    if (!post) {
      throw new NotFoundException(`Blog post with slug ${slug} not found`);
    }
    post.views_count = (post.views_count || 0) + 1;
    return this.blogRepository.save(post);
  }

  async update(id: string, dto: UpdateBlogPostDto): Promise<BlogPost> {
    const post = await this.findOne(id);
    // Auto-set published_at when publishing for the first time
    if (dto.is_published && !post.is_published && !post.published_at) {
      (dto as any).published_at = new Date();
    }
    Object.assign(post, dto);
    return this.blogRepository.save(post);
  }

  async remove(id: string): Promise<void> {
    const post = await this.findOne(id);
    await this.blogRepository.remove(post);
  }
}
