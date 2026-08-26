import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Enquiry from '@/models/Enquiry';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      fullName,
      contactNumber,
      email,
      dateOfTravel,
      numberOfPeople,
      hotelCategory,
      numberOfChildren = 0,
    } = body;

    // Validate required fields
    if (!fullName || !contactNumber || !email || !dateOfTravel || !numberOfPeople || !hotelCategory) {
      return NextResponse.json(
        { success: false, error: 'All required fields must be provided' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate dateOfTravel is not in the past
    const travelDate = new Date(dateOfTravel);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Ignore time portion for date comparison

    if (travelDate < today) {
      return NextResponse.json(
        { success: false, error: 'Date of travel cannot be in the past' },
        { status: 400 }
      );
    }

    // Validate numberOfPeople
    if (numberOfPeople < 1) {
      return NextResponse.json(
        { success: false, error: 'Number of people must be at least 1' },
        { status: 400 }
      );
    }

    // Validate hotelCategory
    const validCategories = ['Standard', 'Deluxe', 'Luxury'];
    if (!validCategories.includes(hotelCategory)) {
      return NextResponse.json(
        { success: false, error: 'Invalid hotel category' },
        { status: 400 }
      );
    }

    await dbConnect();

    const newEnquiry = await Enquiry.create({
      fullName,
      contactNumber,
      email,
      dateOfTravel: travelDate,
      numberOfPeople,
      hotelCategory,
      numberOfChildren,
    });

    return NextResponse.json({ success: true, data: newEnquiry }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating enquiry:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await dbConnect();

    // Fetch all enquiries sorted by createdAt descending
    const enquiries = await Enquiry.find({}).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: enquiries }, { status: 200 });
  } catch (error: any) {
    console.error('Error fetching enquiries:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
