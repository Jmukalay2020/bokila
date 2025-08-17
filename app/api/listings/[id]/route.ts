import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const listing = await prisma.listing.findUnique({
      where: {
        id: params.id
      },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        }
      }
    });

    if (!listing) {
      return NextResponse.json({ error: 'Annonce non trouvée' }, { status: 404 });
    }

    return NextResponse.json(listing);
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'annonce:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const body = await request.json();
    
    // Vérifier que l'utilisateur est propriétaire de l'annonce
    const existingListing = await prisma.listing.findUnique({
      where: { id: params.id },
      include: { user: true }
    });

    if (!existingListing || existingListing.user.email !== session.user.email) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 403 });
    }

    const updatedListing = await prisma.listing.update({
      where: { id: params.id },
      data: {
        title: body.title,
        description: body.description,
        category: body.category,
        price: body.price,
        location: body.location,
        phone: body.phone,
        email: body.email,
        whatsapp: body.whatsapp,
        images: body.images,
        // Vehicle specific
        brand: body.brand,
        model: body.model,
        year: body.year,
        mileage: body.mileage,
        fuelType: body.fuelType,
        transmission: body.transmission,
        // Equipment specific
        rentalPeriod: body.rentalPeriod,
        deposit: body.deposit,
        // Service specific
        serviceType: body.serviceType,
        availability: body.availability,
      }
    });

    return NextResponse.json(updatedListing);
  } catch (error) {
    console.error('Erreur lors de la mise à jour de l\'annonce:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    // Vérifier que l'utilisateur est propriétaire de l'annonce
    const existingListing = await prisma.listing.findUnique({
      where: { id: params.id },
      include: { user: true }
    });

    if (!existingListing || existingListing.user.email !== session.user.email) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 403 });
    }

    await prisma.listing.delete({
      where: { id: params.id }
    });

    return NextResponse.json({ message: 'Annonce supprimée avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'annonce:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}