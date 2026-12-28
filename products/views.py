from django.shortcuts import render

# Create your views here.
import datetime
from bson import ObjectId
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from db import db

# Helper function to convert Mongo ObjectId to string
def parse_json(data):
    if isinstance(data, list):
        for item in data:
            item['_id'] = str(item['_id'])
        return data
    elif isinstance(data, dict):
        data['_id'] = str(data['_id'])
        return data
    return data

# 1. GET ALL PRODUCTS (Public with Filters & Search) - Section 5.1.3
@api_view(['GET'])
@permission_classes([AllowAny])
def get_products(request):
    products_collection = db['products']
    
    search = request.GET.get('search', '')
    category = request.GET.get('category', '')
    min_price = request.GET.get('minPrice', None)
    max_price = request.GET.get('maxPrice', None)
    sort_by = request.GET.get('sortBy', 'newest')

    query = {}

    if search:
        query['$or'] = [
            {'title': {'$regex': search, '$options': 'i'}},
            {'description': {'$regex': search, '$options': 'i'}}
        ]

    if category:
        query['category'] = category

    if min_price or max_price:
        query['price'] = {}
        if min_price:
            query['price']['$gte'] = float(min_price)
        if max_price:
            query['price']['$lte'] = float(max_price)

    # Fetch and Sort
    cursor = products_collection.find(query)
    
    if sort_by == 'priceAsc':
        cursor = cursor.sort('price', 1)
    elif sort_by == 'priceDesc':
        cursor = cursor.sort('price', -1)
    else:
        cursor = cursor.sort('createdAt', -1)

    products = list(cursor)
    return Response(parse_json(products), status=status.HTTP_200_OK)

# 2. CREATE PRODUCT (Admin Endpoint) - Section 5.1.3
@api_view(['POST'])
def create_product(request):
    data = request.data
    products_collection = db['products']

    title = data.get('title')
    price = data.get('price')
    category = data.get('category')
    description = data.get('description', '')
    images = data.get('images', [])
    stock_level = data.get('stockLevel', 10)

    if not title or not price or not category:
        return Response({'error': 'Title, price, and category are required'}, status=status.HTTP_400_BAD_REQUEST)

    product_doc = {
        'title': title,
        'price': float(price),
        'category': category,
        'description': description,
        'images': images,
        'stockLevel': int(stock_level),
        'createdAt': datetime.datetime.utcnow()
    }

    result = products_collection.insert_one(product_doc)
    product_doc['_id'] = str(result.inserted_id)

    return Response({'message': 'Product created successfully', 'product': product_doc}, status=status.HTTP_201_CREATED)