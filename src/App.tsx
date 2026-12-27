import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import {
  FamilyFilter,
  PageRoute,
  TEXTILE_PIECES,
  TextilePiece,
} from './data/siteConfig';
import { AboutPage } from './pages/AboutPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ContactPage, EnquiryContext } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedPieceId, setSelectedPieceId] = useState<string>(TEXTILE_PIECES[0].id);
  const [collectionsInitialId, setCollectionsInitialId] = useState<string | undefined>(
    undefined
  );
  const [collectionsInitialFilter, setCollectionsInitialFilter] =
    useState<FamilyFilter>('all');
  const [enquiryContext, setEnquiryContext] = useState<EnquiryContext>({
    requestType: 'quote',
  });

  const scrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.replace(/^#\/?/, '').trim();
      if (!h || h === 'home') setCurrentPage('home');
      else if (h === 'collections') setCurrentPage('collections');
      else if (h === 'about') setCurrentPage('about');
      else if (h === 'contact') setCurrentPage('contact');
      else if (h.startsWith('piece/')) {
        const id = h.slice(6);
        if (TEXTILE_PIECES.some((p) => p.id === id)) {
          setSelectedPieceId(id);
          setCurrentPage('product');
        }
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const navigate = useCallback(
    (page: PageRoute) => {
      if (page === 'collections') {
        setCollectionsInitialId(undefined);
        setCollectionsInitialFilter('all');
      }
      setCurrentPage(page);
      window.location.hash = page;
      scrollTop();
    },
    [scrollTop]
  );

  const handleEnterCollection = useCallback(
    (collectionId: string, family: FamilyFilter = 'all') => {
      setCollectionsInitialId(family === 'all' ? collectionId : undefined);
      setCollectionsInitialFilter(family);
      setCurrentPage('collections');
      window.location.hash = 'collections';
      scrollTop();
    },
    [scrollTop]
  );

  const handleSelectPiece = useCallback(
    (piece: TextilePiece) => {
      setSelectedPieceId(piece.id);
      setCurrentPage('product');
      window.location.hash = `piece/${piece.id}`;
      scrollTop();
    },
    [scrollTop]
  );

  const handleOpenQuote = useCallback(
    (piece?: TextilePiece) => {
      setEnquiryContext({
        requestType: 'quote',
        collectionName: piece?.collectionName.toUpperCase(),
        pieceName: piece?.name,
      });
      setCurrentPage('contact');
      window.location.hash = 'contact';
      scrollTop();
    },
    [scrollTop]
  );

  const handleOpenEnquiry = useCallback(
    (piece?: TextilePiece) => {
      setEnquiryContext({
        requestType: 'enquiry',
        collectionName: piece?.collectionName.toUpperCase(),
        pieceName: piece?.name,
      });
      setCurrentPage('contact');
      window.location.hash = 'contact';
      scrollTop();
    },
    [scrollTop]
  );

  return (
    <div className="min-h-screen bg-[#ebe9e1] text-[#241b15]">
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenEnquiry={() => handleOpenQuote()}
      />

      {currentPage === 'home' && (
        <HomePage
          onEnterCollection={handleEnterCollection}
          onSelectPiece={handleSelectPiece}
        />
      )}

      {currentPage === 'collections' && (
        <CollectionsPage
          key={`${collectionsInitialId || 'all'}-${collectionsInitialFilter}`}
          initialCollectionId={collectionsInitialId}
          initialFilter={collectionsInitialFilter}
          onSelectPiece={handleSelectPiece}
          onOpenEnquiry={() => handleOpenEnquiry()}
        />
      )}

      {currentPage === 'product' && (
        <ProductDetailPage
          pieceId={selectedPieceId}
          onSelectPiece={handleSelectPiece}
          onBackToCollections={() => navigate('collections')}
          onOpenQuote={handleOpenQuote}
          onOpenEnquiry={handleOpenEnquiry}
        />
      )}

      {currentPage === 'about' && (
        <AboutPage
          onOpenQuote={() => handleOpenQuote()}
          onOpenEnquiry={() => handleOpenEnquiry()}
          onNavigateCollections={() => navigate('collections')}
        />
      )}

      {currentPage === 'contact' && (
        <ContactPage initialContext={enquiryContext} />
      )}
    </div>
  );
}
