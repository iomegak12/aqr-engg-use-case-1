"""
seeder.py — Seeds the in-memory store with 20 sample Indian customer records
on server startup. Records are only inserted if the store is empty, so a
server restart always starts with a clean, predictable dataset.
"""

from app.store import store

_SEED_CUSTOMERS = [
    {
        "customer_name": "Arjun Ramesh Iyer",
        "customer_address": "12, Thirumalai Nagar, Adyar, Chennai - 600020, Tamil Nadu",
        "customer_email": "arjun.iyer@example.in",
        "customer_phone": "9841012345",
        "credit_limit": 25000,
    },
    {
        "customer_name": "Priya Subramaniam",
        "customer_address": "45, MG Road, Bengaluru - 560001, Karnataka",
        "customer_email": "priya.subramaniam@example.in",
        "customer_phone": "9845067890",
        "credit_limit": 15000,
    },
    {
        "customer_name": "Vikram Anand Sharma",
        "customer_address": "7, Connaught Place, New Delhi - 110001, Delhi",
        "customer_email": "vikram.sharma@example.in",
        "customer_phone": "9810123456",
        "credit_limit": 50000,
    },
    {
        "customer_name": "Deepa Krishnamurthy",
        "customer_address": "88, Anna Salai, Nungambakkam, Chennai - 600006, Tamil Nadu",
        "customer_email": "deepa.krishnamurthy@example.in",
        "customer_phone": "9884034567",
        "credit_limit": 10000,
    },
    {
        "customer_name": "Rajesh Kumar Gupta",
        "customer_address": "23, Park Street, Kolkata - 700016, West Bengal",
        "customer_email": "rajesh.gupta@example.in",
        "customer_phone": "9830045678",
        "credit_limit": 30000,
    },
    {
        "customer_name": "Sneha Patil",
        "customer_address": "56, Koregaon Park, Pune - 411001, Maharashtra",
        "customer_email": "sneha.patil@example.in",
        "customer_phone": "9870056789",
        "credit_limit": 20000,
    },
    {
        "customer_name": "Mohan Venkataraman",
        "customer_address": "9, Besant Nagar Beach Road, Chennai - 600090, Tamil Nadu",
        "customer_email": "mohan.venkataraman@example.in",
        "customer_phone": "9791067890",
        "credit_limit": 12000,
    },
    {
        "customer_name": "Kavitha Nair",
        "customer_address": "34, MG Road, Ernakulam, Kochi - 682035, Kerala",
        "customer_email": "kavitha.nair@example.in",
        "customer_phone": "9847078901",
        "credit_limit": 18000,
    },
    {
        "customer_name": "Suresh Babu Reddy",
        "customer_address": "102, Banjara Hills Road No. 12, Hyderabad - 500034, Telangana",
        "customer_email": "suresh.reddy@example.in",
        "customer_phone": "9989089012",
        "credit_limit": 40000,
    },
    {
        "customer_name": "Anitha Chandrasekaran",
        "customer_address": "67, Frazer Town, Bengaluru - 560005, Karnataka",
        "customer_email": "anitha.chan@example.in",
        "customer_phone": "9900090123",
        "credit_limit": 8000,
    },
    {
        "customer_name": "Karthik Balaji",
        "customer_address": "15, Velachery Main Road, Chennai - 600042, Tamil Nadu",
        "customer_email": "karthik.balaji@example.in",
        "customer_phone": "9841101234",
        "credit_limit": 22000,
    },
    {
        "customer_name": "Meena Sundaram",
        "customer_address": "3, Sarojini Nagar, New Delhi - 110023, Delhi",
        "customer_email": "meena.sundaram@example.in",
        "customer_phone": "9811112345",
        "credit_limit": 5000,
    },
    {
        "customer_name": "Ravi Shankar Pillai",
        "customer_address": "77, Thycaud, Thiruvananthapuram - 695014, Kerala",
        "customer_email": "ravi.pillai@example.in",
        "customer_phone": "9846123456",
        "credit_limit": 35000,
    },
    {
        "customer_name": "Lakshmi Devi Menon",
        "customer_address": "21, Jubilee Hills, Hyderabad - 500033, Telangana",
        "customer_email": "lakshmi.menon@example.in",
        "customer_phone": "9398134567",
        "credit_limit": 27000,
    },
    {
        "customer_name": "Arun Prasad Joshi",
        "customer_address": "5, Law College Road, Pune - 411004, Maharashtra",
        "customer_email": "arun.joshi@example.in",
        "customer_phone": "9823145678",
        "credit_limit": 16000,
    },
    {
        "customer_name": "Divya Raghunathan",
        "customer_address": "48, T. Nagar, Chennai - 600017, Tamil Nadu",
        "customer_email": "divya.raghunathan@example.in",
        "customer_phone": "9841156789",
        "credit_limit": 9000,
    },
    {
        "customer_name": "Sanjay Mehta",
        "customer_address": "11, Nariman Point, Mumbai - 400021, Maharashtra",
        "customer_email": "sanjay.mehta@example.in",
        "customer_phone": "9820167890",
        "credit_limit": 50000,
    },
    {
        "customer_name": "Radha Gopalan",
        "customer_address": "60, Race Course Road, Coimbatore - 641018, Tamil Nadu",
        "customer_email": "radha.gopalan@example.in",
        "customer_phone": "9843178901",
        "credit_limit": 11000,
    },
    {
        "customer_name": "Harish Chandra Bose",
        "customer_address": "29, Salt Lake City Sector V, Kolkata - 700091, West Bengal",
        "customer_email": "harish.bose@example.in",
        "customer_phone": "9831189012",
        "credit_limit": 45000,
    },
    {
        "customer_name": "Nithya Balakrishnan",
        "customer_address": "8, Kamarajar Salai, Madurai - 625009, Tamil Nadu",
        "customer_email": "nithya.bala@example.in",
        "customer_phone": "9843190123",
        "credit_limit": 7500,
    },
]


def seed() -> None:
    """Insert seed records only when the store is completely empty."""
    if store._records:
        return
    for customer in _SEED_CUSTOMERS:
        store.add(**customer)
