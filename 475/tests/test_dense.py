import sys
import unittest
from itertools import permutations
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"src"))
from verify import valid_witness
from verify_dense import verify_dense


class DenseTests(unittest.TestCase):
    def setUp(self):
        p,g=7,3
        self.header="# p=7 g=3 dense lo=0 hi=2\n"
        self.rows=[]
        self.powers=[pow(g,i,p) for i in range(p-1)]
        seen=set()
        # Independently enumerate small orbits by actual scalar images.
        for mask in range(1<<6):
            if mask.bit_count()>2:
                continue
            missing=frozenset(self.powers[i] for i in range(6) if mask>>i&1)
            if missing in seen:
                continue
            seen.update(frozenset(c*x%p for x in missing) for c in range(1,p))
            a=set(range(1,p))-missing
            order=next(seq for seq in permutations(a) if valid_witness(a,seq,p))
            self.rows.append(" ".join(map(str,(mask,*order)))+"\n")

    def check(self,rows):
        return verify_dense([self.header,*rows],7,0,2)

    def test_complete(self):
        self.assertEqual(self.check(self.rows)["covered_sets"],22)

    def test_missing(self):
        with self.assertRaises(ValueError):
            self.check(self.rows[:-1])

    def test_duplicate_scaled_orbit(self):
        mask,*order=map(int,self.rows[1].split())
        shifted=(mask*2)%64+(mask*2)//64
        scaled=[3*x%7 for x in order]
        with self.assertRaises(ValueError):
            self.check(self.rows+[" ".join(map(str,(shifted,*scaled)))])

    def test_wrong_order(self):
        with self.assertRaises(ValueError):
            self.check(self.rows+["1 1 1 1 1 1"])


if __name__=="__main__":
    unittest.main()
