import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEnquiry extends Document {
  fullName: string;
  contactNumber: string;
  email: string;
  dateOfTravel: Date;
  numberOfPeople: number;
  hotelCategory: 'Standard' | 'Deluxe' | 'Luxury';
  numberOfChildren: number;
  createdAt: Date;
}

const EnquirySchema: Schema<IEnquiry> = new Schema({
  fullName: {
    type: String,
    required: true,
  },
  contactNumber: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  dateOfTravel: {
    type: Date,
    required: true,
  },
  numberOfPeople: {
    type: Number,
    required: true,
    min: 1,
  },
  hotelCategory: {
    type: String,
    enum: ['Standard', 'Deluxe', 'Luxury'],
    required: true,
  },
  numberOfChildren: {
    type: Number,
    min: 0,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Enquiry: Model<IEnquiry> = mongoose.models.Enquiry || mongoose.model<IEnquiry>('Enquiry', EnquirySchema);

export default Enquiry;
