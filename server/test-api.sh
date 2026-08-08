#!/bin/bash

echo "========================================="
echo "   🧘 BodhiMind API Testing"
echo "========================================="

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[0;33m'
NC='\033[0m' # No Color

# Base URL
BASE_URL="http://localhost:5000"

echo -e "\n${YELLOW}1. Health Check${NC}"
curl -s $BASE_URL/api/health
echo -e "\n"

echo -e "${YELLOW}2. Register User${NC}"
REGISTER=$(curl -s -X POST $BASE_URL/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}')
echo $REGISTER
echo -e "\n"

echo -e "${YELLOW}3. Login User${NC}"
LOGIN=$(curl -s -X POST $BASE_URL/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}')
echo $LOGIN
echo -e "\n"

# Extract token using grep and sed (no jq required)
TOKEN=$(echo $LOGIN | grep -o '"token":"[^"]*"' | sed 's/"token":"//' | sed 's/"//')

if [ -n "$TOKEN" ] && [ "$TOKEN" != "null" ]; then
  echo -e "${GREEN}✅ Token received: ${TOKEN:0:20}...${NC}"
  
  echo -e "\n${YELLOW}4. Get Profile (Protected)${NC}"
  curl -s $BASE_URL/api/auth/me \
    -H "Authorization: Bearer $TOKEN"
  echo -e "\n"
  
  echo -e "${YELLOW}5. Create Session${NC}"
  curl -s -X POST $BASE_URL/api/sessions \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"type":"meditation","duration":10,"mood":{"before":"stressed","after":"good"},"details":{"practiceType":"breath_focused"}}'
  echo -e "\n"
  
  echo -e "${YELLOW}6. Get Sessions${NC}"
  curl -s $BASE_URL/api/sessions \
    -H "Authorization: Bearer $TOKEN"
  echo -e "\n"
  
  echo -e "${YELLOW}7. Get Stats${NC}"
  curl -s $BASE_URL/api/sessions/stats \
    -H "Authorization: Bearer $TOKEN"
  echo -e "\n"
  
  echo -e "${YELLOW}8. Get Streak${NC}"
  curl -s $BASE_URL/api/progress/streak \
    -H "Authorization: Bearer $TOKEN"
  echo -e "\n"
  
  echo -e "${YELLOW}9. Log Mood${NC}"
  curl -s -X POST $BASE_URL/api/mood \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"mood":"good","energy":"medium","stress":"low","context":"After meditation"}'
  echo -e "\n"
  
  echo -e "${YELLOW}10. Get Mood History${NC}"
  curl -s $BASE_URL/api/mood \
    -H "Authorization: Bearer $TOKEN"
  echo -e "\n"
  
  echo -e "${GREEN}✅ All tests completed!${NC}"
else
  echo -e "${RED}❌ Login failed, cannot test protected routes${NC}"
fi

echo -e "\n========================================="