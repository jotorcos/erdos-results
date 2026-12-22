"""Positive and adversarial controls for the streaming C++ verifier."""
import gzip
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
HEADER="# p=47 g=5 dense lo=0 hi=0\n"

@unittest.skipUnless(shutil.which("g++"),"g++ required for C++ verifier controls")
class DenseStreamTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp=tempfile.TemporaryDirectory()
        cls.bin=Path(cls.temp.name)/"verifier"
        subprocess.run(["g++","-std=c++20","-O2",str(ROOT/"src/verify_dense_stream.cpp"),
                        "-o",str(cls.bin)],check=True)
        with gzip.open(ROOT/"results/p47-dense.tsv.gz","rt",encoding="ascii") as fp:
            next(fp)
            cls.row=next(fp)
        assert cls.row.split()[0]=="0"

    @classmethod
    def tearDownClass(cls):
        cls.temp.cleanup()

    def run_check(self,data):
        return subprocess.run([str(self.bin),"0","0"],input=data,text=True,
                              capture_output=True)

    def test_valid(self):
        self.assertEqual(self.run_check(HEADER+self.row).returncode,0)

    def test_truncation(self):
        self.assertNotEqual(self.run_check(HEADER).returncode,0)

    def test_duplicate(self):
        self.assertNotEqual(self.run_check(HEADER+self.row*2).returncode,0)

    def test_corruption(self):
        row=self.row.strip().split("\t")
        row[1]=row[2]
        self.assertNotEqual(self.run_check(HEADER+"\t".join(row)+"\n").returncode,0)

    def test_wrong_range(self):
        self.assertNotEqual(self.run_check(HEADER.replace("hi=0","hi=1")+self.row).returncode,0)
