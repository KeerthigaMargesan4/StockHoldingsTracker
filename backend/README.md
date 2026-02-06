curl -X POST http://localhost:5000/auth/login \
-H "Content-Type: application/json" \
-d "{\"username\":\"admin\",\"password\":\"admin\"}"

curl -X GET http://localhost:5000/portfolio \
-H "Authorization: Bearer "


curl -X POST http://localhost:5000/portfolio \
-d "{\"symbol\":\"ITC\",\"quantity\":10,\"price\":150}" \
-H "Content-Type: application/json" \
-H "Authorization: Bearer " 

curl -X PUT http://localhost:5000/portfolio/1 \
-d "{\"quantity\":20,\"price\":155}" \
 -H "Content-Type: application/json" \
 -H "Authorization: Bearer "
 

curl -X DELETE http://localhost:5000/portfolio/1 \
 -H "Authorization: Bearer "
