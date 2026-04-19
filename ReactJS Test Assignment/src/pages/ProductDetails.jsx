import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProductById } from '../store/productsSlice';
import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(255, 107, 107, 0.7); }
  70% { box-shadow: 0 0 0 20px rgba(255, 107, 107, 0); }
  100% { box-shadow: 0 0 0 0 rgba(255, 107, 107, 0); }
`;

const Container = styled.div`
  max-width: 1000px;
  margin: 40px auto;
  padding: 40px 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 20px;
  }
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.1);
  backdrop-filter: blur(10px);
`;

const ImageContainer = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  transition: transform 0.3s ease;
  &:hover {
    transform: scale(1.02);
  }
`;

const Image = styled.img`
  width: 100%;
  height: 500px;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
  ${ImageContainer}:hover & {
    transform: scale(1.05);
  }
`;

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 500px;
  background: linear-gradient(45deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 200%;
  animation: loading 1.5s infinite;
  border-radius: 16px;
  @keyframes loading {
    0% { background-position: 200% 0%; }
    100% { background-position: -200% 0%; }
  }
`;

const Title = styled.h1`
  font-size: 2.8rem;
  margin-bottom: 15px;
  color: #2c3e50;
  font-weight: 700;
  line-height: 1.2;
`;

const Price = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  color: #27ae60;
  margin-bottom: 25px;
  text-shadow: 0 2px 4px rgba(39, 174, 96, 0.3);
`;

const Category = styled.div`
  color: #7f8c8d;
  font-size: 1.3rem;
  margin-bottom: 25px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const Description = styled.p`
  line-height: 1.8;
  color: #34495e;
  font-size: 1.1rem;
  margin-bottom: 30px;
`;

const Button = styled.button`
  background: linear-gradient(45deg, #3498db, #2980b9);
  color: white;
  border: none;
  padding: 18px 36px;
  border-radius: 50px;
  cursor: pointer;
  font-size: 1.2rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(52, 152, 219, 0.4);
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 35px rgba(52, 152, 219, 0.6);
  }
  &:active {
    animation: ${pulse} 0.5s ease;
  }
`;

const Loading = styled.div`
  grid-column: 1 / -1;
  text-align: center;
  padding: 100px 20px;
  font-size: 1.6rem;
  color: #7f8c8d;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 25px;
`;

const Error = styled.div`
  grid-column: 1 / -1;
  text-align: center;
  color: #e74c3c;
  padding: 100px 20px;
  font-size: 1.4rem;
  background: rgba(231, 76, 60, 0.1);
  border-radius: 12px;
`;

const BackButton = styled(Button)`
  background: linear-gradient(45deg, #95a5a6, #7f8c8d);
  box-shadow: 0 6px 20px rgba(149, 165, 166, 0.4);
  &:hover {
    box-shadow: 0 10px 30px rgba(149, 165, 166, 0.6);
  }
  margin-bottom: 20px;
  align-self: flex-start;
`;

export function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentProduct, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (status === 'loading' || !currentProduct) return (
    <Container>
      <Loading>
        <div style={{width: '60px', height: '60px', border: '4px solid #ecf0f1', borderTop: '4px solid #3498db', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
        Loading product details...
      </Loading>
    </Container>
  );
  if (error) return (
    <Container>
      <Error>{error}</Error>
    </Container>
  );

  return (
    <Container>
      <div>
        <BackButton onClick={() => navigate('/')}>← Back to Products</BackButton>
        <ImageContainer>
          {currentProduct.thumbnail || currentProduct.images?.[0] ? (
            <Image src={currentProduct.thumbnail || currentProduct.images?.[0]} alt={currentProduct.title} />
          ) : (
            <ImagePlaceholder />
          )}
        </ImageContainer>
      </div>
      <div>
        <Category>Category: {currentProduct.category}</Category>
        <Title>{currentProduct.title}</Title>
        <Price>${currentProduct.price}</Price>
        <Description>{currentProduct.description}</Description>
        <Button>Add to Cart</Button>
      </div>
    </Container>
  );
}

